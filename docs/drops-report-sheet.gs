/**
 * PASSPRIVÉ Drops — live redemption report in Google Sheets (Apps Script)
 * ------------------------------------------------------------------------
 * Pulls live numbers from the PassPrivé database every 5 minutes and rewrites three tabs:
 *   Summary      totals + one row per drop restaurant (all-time, today, last 7 days, last redeemed)
 *   Redemptions  every redemption, newest first
 *   Sign-ups     every number that signed up on the drops page, newest first
 * Read-only: it calls public.drop_report(token), which cannot redeem or change anything.
 * Guests appear with first name and the last 2 digits of their number only.
 *
 * INSTALL (once):
 * 1. Open the sheet → Extensions → Apps Script. Replace the file with THIS file and Save.
 * 2. Project Settings (gear) → Script properties → add three properties:
 *        SUPABASE_URL       = https://slhjiyxfjplbyhmrqgyy.supabase.co
 *        SUPABASE_ANON_KEY  = <the public anon key: NEXT_PUBLIC_SUPABASE_ANON_KEY>
 *        REPORT_TOKEN       = <the report token>
 * 3. Back in the editor, pick the function "setup" and press Run. Authorise when asked.
 *    It fills the tabs now and refreshes them every 5 minutes from then on.
 * Reload the sheet to get the "Privé Drops → Refresh now" menu.
 */

var TABS = { summary: 'Summary', redemptions: 'Redemptions', signups: 'Sign-ups' };
var EVERY_MINUTES = 5;

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Privé Drops').addItem('Refresh now', 'refresh').addToUi();
}

/** Run once: refresh now and every 5 minutes after. */
function setup() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'refresh') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('refresh').timeBased().everyMinutes(EVERY_MINUTES).create();
  refresh();
}

function refresh() {
  var props = PropertiesService.getScriptProperties();
  var url = props.getProperty('SUPABASE_URL');
  var key = props.getProperty('SUPABASE_ANON_KEY');
  var token = props.getProperty('REPORT_TOKEN');
  if (!url || !key || !token) throw new Error('Set SUPABASE_URL, SUPABASE_ANON_KEY and REPORT_TOKEN in Script properties.');

  var res = UrlFetchApp.fetch(url.replace(/\/+$/, '') + '/rest/v1/rpc/drop_report', {
    method: 'post',
    contentType: 'application/json',
    headers: { apikey: key, Authorization: 'Bearer ' + key },
    payload: JSON.stringify({ p_token: token }),
    muteHttpExceptions: true,
  });
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (res.getResponseCode() !== 200) {
    status_(ss, 'Refresh failed (' + res.getResponseCode() + '): ' + res.getContentText().slice(0, 200));
    return;
  }
  var d = JSON.parse(res.getContentText());
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    writeSummary_(ss, d);
    writeTable_(ss, TABS.redemptions,
      ['Redeemed (Mauritius)', 'Restaurant', 'Guest name', 'Phone', 'How'],
      d.redemptions.map(function (r) { return [r.at, r.restaurant, r.full_name || 'Guest', r.phone, r.via === 'pin' ? 'PIN' : 'Staff']; }));
    writeTable_(ss, TABS.signups,
      ['Signed up (Mauritius)', 'Guest', 'Phone', 'PassPrivé account', 'Redemptions'],
      d.signups.map(function (s) { return [s.signed_up, s.first_name || '', s.phone, s.has_account ? 'Yes' : 'No', s.redemptions]; }));
  } finally {
    lock.releaseLock();
  }
}

function writeSummary_(ss, d) {
  var sh = tab_(ss, TABS.summary);
  sh.clearContents();
  var t = d.totals;
  var top = [
    ['Privé Drops: live report', ''],
    ['Updated (Mauritius)', d.generated_at],
    ['', ''],
    ['Sign-ups (verified numbers)', t.signups],
    ['People who redeemed', t.people_redeemed],
    ['Redemptions, all time', t.redemptions],
    ['Redemptions today', t.redemptions_today],
    ['', ''],
  ];
  sh.getRange(1, 1, top.length, 2).setValues(top);
  var head = ['Restaurant', 'Redemptions', 'Unique people', 'Today', 'Last 7 days', 'Last redeemed (Mauritius)', 'Redeemed by (name, phone)'];
  var rows = d.restaurants.map(function (r) {
    return [r.restaurant, r.redemptions, r.unique_people, r.today, r.last_7_days, r.last_redeemed || '—', r.redeemed_by || '—'];
  });
  var start = top.length + 1;
  sh.getRange(start, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#ffe3d6');
  if (rows.length) sh.getRange(start + 1, 1, rows.length, head.length).setValues(rows);
  sh.getRange(start + 1, head.length, Math.max(rows.length, 1), 1).setWrap(true);
  sh.getRange(1, 1).setFontWeight('bold').setFontSize(14);
  sh.getRange(4, 1, 4, 1).setFontWeight('bold');
  sh.autoResizeColumns(1, head.length);
}

function writeTable_(ss, name, head, rows) {
  var sh = tab_(ss, name);
  sh.clearContents();
  sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#ffe3d6');
  sh.setFrozenRows(1);
  if (rows.length) sh.getRange(2, 1, rows.length, head.length).setNumberFormat('@').setValues(rows);
  sh.autoResizeColumns(1, head.length);
}

function tab_(ss, name) {
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function status_(ss, msg) {
  tab_(ss, TABS.summary).getRange('A2:B2').setValues([['Updated (Mauritius)', msg]]);
}
