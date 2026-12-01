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
 */

var HEADERS = [
  "Date", "Title", "Company", "Location", "Source",
  "Keyword", "Job URL", "Status", "Notes", "Job ID"
];

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length)
        .setFontWeight("bold")
        .setBackground("#202124")
        .setFontColor("#ffffff");
      sheet.setFrozenRows(1);
      sheet.setColumnWidth(2, 260);  // Title
      sheet.setColumnWidth(7, 320);  // Job URL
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
      data.job_id || ""
    ]);

    // Turn the URL cell into a clickable "Open Job" link
    if (url) {
      var row = sheet.getLastRow();
      var safeUrl = url.replace(/"/g, '""');
      sheet.getRange(row, 7).setFormula('=HYPERLINK("' + safeUrl + '","Open Job")');
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput("Google Sheets Webhook Active")
    .setMimeType(ContentService.MimeType.TEXT);
}
