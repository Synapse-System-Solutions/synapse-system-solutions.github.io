/**
 * Google Apps Script web app that adds each website submission as a row.
 *
 * Setup:
 * 1. Create a Google Sheet. Open Extensions -> Apps Script, delete the sample code, paste this file.
 * 2. In Apps Script, open Project Settings (gear icon) -> Script Properties -> Add script property:
 *    Property "SECRET", value: a long random string (e.g. from `openssl rand -hex 24`).
 *    Put the same value in SHEET_SECRET on the backend. Never type the secret into this file:
 *    this file is in a public repository.
 * 3. Deploy -> New deployment -> type "Web app". Execute as: Me. Who has access: Anyone.
 *    ("Anyone" is needed because the backend calls it without a Google login; the secret keeps strangers out.)
 * 4. Copy the web app URL (ends in /exec) into SHEET_WEBHOOK_URL on the backend.
 * After editing this script later: Deploy -> Manage deployments -> edit -> Version: New version,
 * otherwise the URL keeps running the old code.
 */

const SHEET_NAME = "Submissions";
const HEADERS = ["Received (UTC)", "ID", "Name", "Phone or email", "Message", "Language"];

function doPost(e) {
  const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
  if (!secret) return reply({ ok: false, error: "not_configured" });

  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: "bad_json" });
  }
  if (data.secret !== secret) return reply({ ok: false, error: "unauthorized" });

  // Two submissions at the same moment must not write over each other's row.
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([data.receivedAt, data.id, data.name, data.reach, data.message, data.lang].map(asText));
  } finally {
    lock.releaseLock();
  }
  return reply({ ok: true });
}

// A leading apostrophe makes Sheets store the value as plain text: "+966..." keeps
// its plus sign, and text starting with "=" can't run as a formula.
function asText(value) {
  return "'" + String(value == null ? "" : value);
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
