/**
 * Google Apps Script — Job Scraper → Google Sheets Sync
 *
 * SETUP
 * 1. Create a new Google Sheet (e.g. "Data Analyst Job Tracker").
 *    Do NOT create the headers manually — the script creates them on the first row.
 * 2. In the Sheet: Extensions → Apps Script.
 * 3. Delete the default code and paste this whole file.
 * 4. Save (Ctrl+S), then Deploy → New deployment.
 * 5. Gear icon → select type "Web app".
 *    - Description: Job Scraper Sync
 *    - Execute as: Me (your email)
 *    - Who has access: Anyone          <-- required, otherwise the scraper gets 401/403
 * 6. Deploy → Authorize access → Allow. Copy the "Web app" URL (ends in /exec).
 * 7. Put that URL in:
 *    - .env:  GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 *    - GitHub: Settings → Secrets and variables → Actions → New repository secret
 *              name: GOOGLE_SHEET_WEBHOOK_URL
 *
 * NOTES
 * - The script is bound to the Sheet, so it writes to the active sheet.
 * - After editing this code later, use Deploy → Manage deployments → Edit →
 *   Version: New version → Deploy, otherwise the old code keeps running.
 * - Test in a browser: open the /exec URL. You should see "Google Sheets Webhook Active".
 * - Writes are serialised with LockService so the scraper's parallel threads
 *   cannot interleave and corrupt rows.
 * - The Job ID column is checked before appending, so a retried or repeated
 *   webhook call never creates a duplicate row.
 */

var HEADERS = [
  "Date", "Title", "Company", "Location", "Source",
  "Keyword", "Job URL", "Status", "Notes", "Job ID"
];

var JOB_ID_COLUMN = 10; // 1-based index of "Job ID" in HEADERS

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    // Wait up to 30s for any concurrent execution to finish writing.
    lock.waitLock(30000);

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    if (sheet.getLastRow() === 0) {
      writeHeaders(sheet);
    }

    var jobId = String(data.job_id || "").trim();
    if (jobId && hasJobId(sheet, jobId)) {
      return jsonResponse({ status: "duplicate", job_id: jobId });
    }

    var url = data.url || "";
    if (url && url.indexOf("http") !== 0) {
      url = "https://" + url;
    }

    sheet.appendRow([
      data.date || new Date(),
      data.title || "",
      data.company || "",
      data.location || "",
      data.source || "",
      data.keyword || "",
      url,
      "New",
      "",
      jobId
    ]);

    // Turn the URL cell into a clickable "Open Job" link
    if (url) {
      var row = sheet.getLastRow();
      var safeUrl = url.replace(/"/g, '""');
      sheet.getRange(row, 7).setFormula('=HYPERLINK("' + safeUrl + '","Open Job")');
    }

    return jsonResponse({ status: "success" });
  } catch (error) {
    return jsonResponse({ status: "error", message: error.toString() });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignored) {
      // Lock was never acquired; nothing to release.
    }
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput("Google Sheets Webhook Active")
    .setMimeType(ContentService.MimeType.TEXT);
}

function writeHeaders(sheet) {
  sheet.appendRow(HEADERS);
  sheet.getRange(1, 1, 1, HEADERS.length)
    .setFontWeight("bold")
    .setBackground("#202124")
    .setFontColor("#ffffff");
  sheet.setFrozenRows(1);
  sheet.setColumnWidth(2, 260);  // Title
  sheet.setColumnWidth(7, 320);  // Job URL
  sheet.setColumnWidth(10, 150); // Job ID
}

function hasJobId(sheet, jobId) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return false;
  }
  var values = sheet.getRange(2, JOB_ID_COLUMN, lastRow - 1, 1).getValues();
  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0]).trim() === jobId) {
      return true;
    }
  }
  return false;
}

function jsonResponse(body) {
  return ContentService
    .createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}
