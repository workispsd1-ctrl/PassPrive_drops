/**
 * PASSPRIVÉ — Launch popup capture + Privé Drops data (Google Apps Script web app)
 * ----------------------------------------------------------------------------------
 * Upgraded version of Business_PassPrive/components/launch-sheet.gs. It keeps that script's
 * behaviour unchanged (launch popup: a POST without "action" appends a row to the FIRST tab,
 * skipping duplicate phones/emails), and adds token-protected actions the Privé Drops page uses
 * to read and write its own tabs (Drop, Members, Merchant leads, Orders).
 *
 * INSTALL (replaces the current script, keeps the same /exec URL):
 * 1. Open the launch Sheet → Extensions → Apps Script.
 * 2. Replace the whole file with THIS file and Save.
 * 3. Project Settings (gear) → Script properties → Add property:
 *        DROPS_TOKEN = <a long random secret>
 *    Put the same value in the drops site's environment as DROPS_SHEET_TOKEN.
 * 4. Deploy → Manage deployments → (pencil) edit the EXISTING deployment →
 *    Version: New version → Deploy. Editing the existing deployment keeps the same URL.
 *    (Execute as: Me · Who has access: Anyone — as before.)
 *
 * Without the token, the new actions refuse to answer, so the URL being public does not expose data.
 */

// ---------------- Launch popup (unchanged) ----------------

function doPost(e) {
  var data = {};
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    data = e.parameter || {};
  }
  if (data.action) return dropsPost_(data);

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    // Ensure header row exists.
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Name', 'Phone', 'Email', 'Type', 'Source Page']);
    }

    // Duplicate check: skip if this phone (or email, if given) is already on the list.
    var newPhone = normalize_(data.phone);
    var newEmail = normalize_(data.email);
    if (sheet.getLastRow() > 1) {
      var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
      for (var i = 0; i < rows.length; i++) {
        var existingPhone = normalize_(rows[i][2]); // Phone column
        var existingEmail = normalize_(rows[i][3]); // Email column
        var phoneMatch = newPhone && existingPhone === newPhone;
        var emailMatch = newEmail && existingEmail === newEmail;
        if (phoneMatch || emailMatch) {
          return json_({ result: 'duplicate' });
        }
      }
    }

    sheet.appendRow([
      data.submitted_at || new Date().toLocaleString(),
      data.name || '',
      data.phone || '',
      data.email || '',
      data.type || '',
      data.source || '',
    ]);

    return json_({ result: 'success' });
  } catch (error) {
    return json_({ result: 'error', error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

// Normalizes a value for duplicate comparison: lowercased, digits/letters only.
function normalize_(value) {
  if (value === null || value === undefined) return '';
  return String(value).toLowerCase().replace(/[^a-z0-9]/g, '');
}

// Opening the /exec URL in a browser still confirms the app is live.
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action) return dropsGet_(p);
  return ContentService.createTextOutput('PASSPRIVÉ launch capture is running.');
}

// ---------------- Privé Drops (token required) ----------------

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function authorised_(token) {
  var want = PropertiesService.getScriptProperties().getProperty('DROPS_TOKEN');
  return !!want && token === want;
}

function tab_(name) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sheet) throw new Error('No tab named ' + name);
  return sheet;
}

/** GET ?action=tabs|read&tab=...&token=... */
function dropsGet_(p) {
  try {
    if (!authorised_(p.token)) return json_({ ok: false, error: 'unauthorised' });
    if (p.action === 'tabs') {
      var names = SpreadsheetApp.getActiveSpreadsheet().getSheets().map(function (s) { return s.getName(); });
      return json_({ ok: true, tabs: names });
    }
    if (p.action === 'read') {
      var sheet = tab_(p.tab);
      var values = sheet.getLastRow() ? sheet.getDataRange().getDisplayValues() : [];
      return json_({ ok: true, values: values });
    }
    return json_({ ok: false, error: 'unknown action' });
  } catch (error) {
    return json_({ ok: false, error: String(error) });
  }
}

/** POST { action: addTabs|append|update, token, ... }. Cells are written as plain text. */
function dropsPost_(d) {
  if (!authorised_(d.token)) return json_({ ok: false, error: 'unauthorised' });
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var book = SpreadsheetApp.getActiveSpreadsheet();
    if (d.action === 'addTabs') {
      // d.tabs: [{ title, rows: [[...header], ...seed] }]
      (d.tabs || []).forEach(function (t) {
        if (book.getSheetByName(t.title)) return;
        var s = book.insertSheet(t.title);
        if (t.rows && t.rows.length) writeRows_(s, 1, t.rows);
        s.setFrozenRows(1);
      });
      return json_({ ok: true });
    }
    if (d.action === 'append') {
      var sheet = tab_(d.tab);
      writeRows_(sheet, sheet.getLastRow() + 1, d.rows || []);
      return json_({ ok: true });
    }
    if (d.action === 'update') {
      writeRows_(tab_(d.tab), Number(d.row), [d.values || []]);
      return json_({ ok: true });
    }
    return json_({ ok: false, error: 'unknown action' });
  } catch (error) {
    return json_({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

function writeRows_(sheet, firstRow, rows) {
  if (!rows.length) return;
  var width = rows.reduce(function (w, r) { return Math.max(w, r.length); }, 1);
  var grid = rows.map(function (r) {
    var out = [];
    for (var i = 0; i < width; i++) out.push(r[i] === undefined || r[i] === null ? '' : String(r[i]));
    return out;
  });
  // Plain text: keeps "+230…" phones, "012345" codes and ISO times exactly as sent.
  sheet.getRange(firstRow, 1, grid.length, width).setNumberFormat('@').setValues(grid);
}
