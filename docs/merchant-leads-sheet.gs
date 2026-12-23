/**
 * PASSPRIVÉ Drops — merchant leads → Google Sheet (Apps Script web app)
 * -----------------------------------------------------------------------
 * Every "Want to be the next drop?" form on the drops site adds one row to the "Merchant leads" tab.
 * The site saves the lead to the database first; this sheet is the team's working copy.
 *
 * INSTALL (once):
 * 1. Open the sheet "PassPrivé Drops: merchant leads" → Extensions → Apps Script.
 * 2. Replace the whole file with THIS file and Save.
 * 3. Project Settings (gear) → Script properties → Add property:
 *        LEADS_TOKEN = <a long random secret, 32+ characters>
 * 4. Deploy → New deployment → type "Web app".
 *        Execute as: Me   ·   Who has access: Anyone
 *    Authorise when asked, then copy the Web app URL (ends in /exec).
 * 5. In the drops site's environment (Vercel) add:
 *        MERCHANT_LEADS_SHEET_URL   = <the /exec URL>
 *        MERCHANT_LEADS_SHEET_TOKEN = <the same LEADS_TOKEN>
 *    and redeploy.
 *
 * Without the token the script refuses to write, so the public URL can't be used to spam the sheet.
 * Columns G-I (Status, Owner, Notes) are for the team: the script never touches them.
 */

var TAB = 'Merchant leads';

function doPost(e) {
  var data = {};
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'bad json' });
  }
  var want = PropertiesService.getScriptProperties().getProperty('LEADS_TOKEN');
  if (!want || data.token !== want) return json_({ ok: false, error: 'unauthorised' });

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB);
    if (!sheet) return json_({ ok: false, error: 'no tab ' + TAB });
    var row = [data.receivedAt, data.business, data.name, data.phone, data.type, data.town, 'New', '', ''].map(clean_);
    var at = sheet.getLastRow() + 1;
    // Plain text, so "+230 5…" phones stay as typed and nothing is read as a formula.
    sheet.getRange(at, 1, 1, row.length).setNumberFormat('@').setValues([row]);
    return json_({ ok: true, row: at });
  } catch (error) {
    return json_({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

// A leading = + - @ would make Sheets treat a typed value as a formula: prefix it so it stays text.
function clean_(v) {
  var s = v === null || v === undefined ? '' : String(v).slice(0, 300);
  return /^[=+\-@]/.test(s) && !/^\+230 /.test(s) ? "'" + s : s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput('PassPrivé merchant leads is running.');
}
