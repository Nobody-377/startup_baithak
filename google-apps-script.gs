/**
 * Startup Baithak — Private Google Sheet (Excel) + Private Screenshot Collector
 * -----------------------------------------------------------------------------
 * HOW TO SET UP (2 minutes, 100% Free & Private):
 * 1. Create a new Google Sheet in your Google Drive (keep Share = "Restricted / Only You").
 * 2. In that Sheet, go to: Extensions -> Apps Script.
 * 3. Delete any sample code and paste ALL of this file. Save (Ctrl+S).
 * 4. Click: Deploy -> New deployment -> Select type: "Web app".
 *    - Description: Startup Baithak Registration & Screenshot Sync
 *    - Execute as: "Me" (your Google account)
 *    - Who has access: "Anyone" (write-only via doPost; doGet NEVER returns sheet or Drive data!)
 * 5. Authorize Google Sheets + Google Drive permissions when prompted, and copy the Web App URL.
 *    (All screenshots are saved inside a private Drive folder owned ONLY by you.)
 * 6. Paste that URL into SHEET_WEBHOOK_URL in index.html.
 * 7. Anytime you want an Excel file: open your private Google Sheet -> File -> Download -> Microsoft Excel (.xlsx).
 */

const SHEET_NAME = 'Registrations';
const SCREENSHOT_FOLDER_NAME = 'Startup Baithak Payment Screenshots';
const HEADERS = [
  'Timestamp',
  'Pass ID',
  'Name',
  'Email',
  'Phone',
  'Startup Name',
  'Stage',
  'Idea Summary',
  'Pass Tier',
  'Amount',
  'Payment Mode',
  'Payer UPI ID',
  'UTR / Ref',
  'Screenshot Link',
  'Status',
  'Issue / Notes'
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Optional: select "setupSheet" in Apps Script and click Run to create the tab & headers right now
function setupSheet() {
  getOrCreateSheet_();
  getOrCreateScreenshotFolder_();
}

function getOrCreateScreenshotFolder_() {
  const folders = DriveApp.getFoldersByName(SCREENSHOT_FOLDER_NAME);
  if (folders.hasNext()) {
    return folders.next();
  }
  // Private by default: only the owner account can view files inside this folder
  return DriveApp.createFolder(SCREENSHOT_FOLDER_NAME);
}

function savePrivateScreenshot_(base64Data, mimeType, passId, name) {
  if (!base64Data) return '';
  const folder = getOrCreateScreenshotFolder_();
  const cleanName = String(name || 'Attendee').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 32);
  const cleanPass = String(passId || 'SB').replace(/[^a-zA-Z0-9_-]/g, '');
  const ext = (mimeType && mimeType.indexOf('png') !== -1) ? 'png' : 'jpg';
  const fileName = cleanPass + '_' + cleanName + '_' + Date.now() + '.' + ext;
  const bytes = Utilities.base64Decode(base64Data);
  const blob = Utilities.newBlob(bytes, mimeType || 'image/jpeg', fileName);
  const file = folder.createFile(blob);
  return file.getUrl();
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const sheet = getOrCreateSheet_();

    let screenshotUrl = '';
    if (data.screenshotBase64) {
      screenshotUrl = savePrivateScreenshot_(
        data.screenshotBase64,
        data.screenshotMimeType,
        data.passId,
        data.name
      );
    }

    const rowValues = [
      data.timestamp || new Date().toISOString(),
      data.passId || '',
      data.name || '',
      data.email || '',
      data.phone || '',
      data.startupName || '',
      data.stage || '',
      data.ideaSummary || '',
      data.tier || '',
      data.amount || '',
      data.payMethod || '',
      data.payerUpiId || '',
      data.utr || '',
      screenshotUrl,
      data.status || 'Initiated - Awaiting Payment',
      data.issueDetails || ''
    ];

    // Update existing row by Pass ID (Column B) if already created in Step 1
    let updated = false;
    if (data.passId && sheet.getLastRow() > 1) {
      const passIds = sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues();
      for (let i = 0; i < passIds.length; i++) {
        if (String(passIds[i][0]).trim() === String(data.passId).trim()) {
          if (!screenshotUrl) {
            rowValues[13] = sheet.getRange(i + 2, 14).getValue() || '';
          }
          sheet.getRange(i + 2, 1, 1, rowValues.length).setValues([rowValues]);
          updated = true;
          break;
        }
      }
    }

    if (!updated) {
      sheet.appendRow(rowValues);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, updated: updated, passId: data.passId || '' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    try {
      const sheet = getOrCreateSheet_();
      sheet.appendRow([
        new Date().toISOString(),
        '', '', '', '', '', '', '', '', '', '', '', '', '',
        'Issue - Our Side (Script Error)',
        String(err && err.message ? err.message : err)
      ]);
    } catch (_) {}

    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Public GET intentionally exposes ZERO sheet or screenshot data
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'Startup Baithak private collector active' }))
    .setMimeType(ContentService.MimeType.JSON);
}
