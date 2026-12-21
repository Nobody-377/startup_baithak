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
  if (!ss) {
    throw new Error('No active spreadsheet bound. Open Extensions -> Apps Script from inside your Google Sheet.');
  }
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
    let driveNote = '';
    if (data.screenshotBase64) {
      try {
        screenshotUrl = savePrivateScreenshot_(
          data.screenshotBase64,
          data.screenshotMimeType,
          data.passId,
          data.name
        );
      } catch (driveErr) {
        driveNote = 'Drive upload skipped: ' + String(driveErr && driveErr.message ? driveErr.message : driveErr);
      }
    }

    const combinedIssue = [data.issueDetails || '', driveNote].filter(Boolean).join(' | ');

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
      combinedIssue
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
