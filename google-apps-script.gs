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

// Run "authorizePermissions" once in Apps Script editor so Sheets, Drive, and MailApp scopes are all granted
function authorizePermissions() {
  getOrCreateSheet_();
  getOrCreateScreenshotFolder_();
  return MailApp.getRemainingDailyQuota();
}

function escapeHtml_(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function sendConfirmationEmail_(data) {
  const recipient = String(data.email || '').trim();
  if (!recipient || recipient.indexOf('@') === -1) {
    return { sent: false, reason: 'No valid email provided' };
  }

  const tier = String(data.tier || 'Workshop & Audience Pass');
  const isFounder = tier.toLowerCase().indexOf('founder') !== -1;
  const passId = String(data.passId || '#SB-REG');
  const name = String(data.name || 'Builder');
  const phone = String(data.phone || '-');
  const startupName = String(data.startupName || '-');
  const stage = String(data.stage || '-');
  const ideaSummary = String(data.ideaSummary || '-');

  const subject = 'Registration Confirmed (' + passId + ') — ' + tier + ' | Startup Baithak #01';

  const founderDetailsPlain = isFounder
    ? (
        'Startup / Idea Name : ' + startupName + '\n' +
        'Current Stage       : ' + stage + '\n' +
        'Building / Roadblock: ' + ideaSummary + '\n'
      )
    : '';

  const categoryNextStepsPlain = isFounder
    ? (
        'WHAT HAPPENS NEXT (5 STAGES FOR FOUNDERS):\n' +
        '1. Application (Completed) — We have received your startup details.\n' +
        '2. Selection — Our curation team reviews applications and shortlists startups.\n' +
        '3. Interview — Shortlisted founders join a quick 1-on-1 screening call.\n' +
        '4. Pre-round — Selected founders get pitch & metric prep before the event.\n' +
        '5. Final Round (Panchayat & Spotlight) — Take the Baithak chair live on 26 Dec 2026!\n'
      )
    : (
        'YOUR AUDIENCE & WORKSHOP ACCESS:\n' +
        '- Watch live Founder Showcases & Panchayat sessions.\n' +
        '- Full access to the tactical Skill Karyashala workshop ("Customer Acquisition & Zero-Budget Growth").\n' +
        '- Open builder networking + complimentary Chai & Snacks.\n'
      );

  const plainBody =
    'Namaste ' + name + ',\n\n' +
    'Your registration for Startup Baithak — Edition #01 is CONFIRMED!\n\n' +
    '--- YOUR REGISTRATION DETAILS ---\n' +
    'Pass ID   : ' + passId + '\n' +
    'Category  : ' + tier + ' (Free Entry)\n' +
    'Name      : ' + name + '\n' +
    'Phone     : ' + phone + '\n' +
    'Email     : ' + recipient + '\n' +
    founderDetailsPlain +
    '\n--- EVENT DETAILS ---\n' +
    'Event     : Startup Baithak #01 — Showcase, Samadhan & Growth Workshop\n' +
    'Date      : Saturday, 26 December 2026\n' +
    'Timing    : 11:00 AM - 5:00 PM IST (Please arrive 15-20 mins early for check-in)\n' +
    'Venue     : Quad AI School of Technology, Gigaspace, Road No. 19, Rajeev Nagar, Digha Ghat, Patna, Bihar 800024\n' +
    'Maps Link : https://maps.app.goo.gl/ENPH5wFz1QtTFyGYA\n' +
    'Food/Chai : Complimentary Chai & Snacks included\n\n' +
    categoryNextStepsPlain +
    '\n--- IMPORTANT ENTRY GUIDELINES ---\n' +
    '- Website registration is mandatory for entry; please carry a screenshot or copy of this email showing your Pass ID (' + passId + ') and a valid photo ID at the venue gate.\n' +
    '- Stay updated via our WhatsApp Community: https://chat.whatsapp.com/Kva7794Ga2hEe2kpm3VYZ0?s=cl&p=a&iam=2\n' +
    '- Watch sessions on YouTube: https://youtube.com/@startupbaithak?si=bQiMPuxjexK10aOs\n\n' +
    'Need help? Reply to this email or write to hello@startupbaithak.in.\n\n' +
    'See you at the Baithak!\n' +
    'Team Startup Baithak\n';

  const founderRowsHtml = isFounder
    ? (
        '<tr><td style="padding:8px 0;color:#64748b;font-size:13px;">Startup / Idea</td><td style="padding:8px 0;color:#0B1D3A;font-weight:700;font-size:13px;text-align:right;">' + escapeHtml_(startupName) + '</td></tr>' +
        '<tr><td style="padding:8px 0;color:#64748b;font-size:13px;">Stage</td><td style="padding:8px 0;color:#0B1D3A;font-weight:700;font-size:13px;text-align:right;">' + escapeHtml_(stage) + '</td></tr>' +
        '<tr><td style="padding:8px 0;color:#64748b;font-size:13px;vertical-align:top;">Summary</td><td style="padding:8px 0;color:#0B1D3A;font-size:13px;text-align:right;">' + escapeHtml_(ideaSummary) + '</td></tr>'
      )
    : '';

  const categoryNextStepsHtml = isFounder
    ? (
        '<div style="background:#FFF4ED;border:1px solid #FFD8BF;border-radius:12px;padding:16px;margin-top:18px;">' +
        '<div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#FF7722;margin-bottom:8px;">5 Stages For Founders — What Happens Next</div>' +
        '<ol style="margin:0;padding-left:18px;color:#0B1D3A;font-size:13px;line-height:1.6;">' +
        '<li><strong>Application (Completed):</strong> Your startup details are logged.</li>' +
        '<li><strong>Selection:</strong> Our curation team reviews &amp; shortlists startups.</li>' +
        '<li><strong>Interview:</strong> Shortlisted founders join a quick screening conversation.</li>' +
        '<li><strong>Pre-round:</strong> Guided pitch &amp; metric prep before stage day.</li>' +
        '<li><strong>Final Round (Panchayat &amp; Spotlight):</strong> Take the Baithak chair live on 26 Dec!</li>' +
        '</ol></div>'
      )
    : (
        '<div style="background:#ECFDF5;border:1px solid #A7F3D0;border-radius:12px;padding:16px;margin-top:18px;">' +
        '<div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#047857;margin-bottom:8px;">Your Audience &amp; Workshop Pass Includes</div>' +
        '<ul style="margin:0;padding-left:18px;color:#0B1D3A;font-size:13px;line-height:1.6;">' +
        '<li>Live access to Founder Showcases &amp; <em>Panchayat</em> sessions.</li>' +
        '<li>Full seat in the <em>Skill Karyashala</em> workshop ("Customer Acquisition &amp; Zero-Budget Growth").</li>' +
        '<li>Builder networking &amp; complimentary Chai &amp; Snacks.</li>' +
        '</ul></div>'
      );

  const htmlBody =
    '<div style="font-family:Arial,Helvetica,sans-serif;background:#FDFBF7;padding:24px;color:#0B1D3A;">' +
    '<div style="max-width:580px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:20px;overflow:hidden;">' +
    '<div style="background:#081730;padding:24px 28px;color:#FFFFFF;">' +
    '<table style="width:100%;border-collapse:collapse;"><tr>' +
    '<td><div style="font-size:11px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#FF7722;">Startup Baithak • Edition #01</div>' +
    '<h2 style="margin:6px 0 0;font-size:22px;line-height:1.25;color:#FFFFFF;">Official Entry Pass</h2></td>' +
    '<td style="text-align:right;vertical-align:top;"><span style="display:inline-block;background:#FF7722;color:#FFFFFF;font-size:10px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;padding:5px 10px;border-radius:999px;">ADMIT ONE • FREE</span></td>' +
    '</tr></table></div>' +
    '<div style="padding:26px 28px;">' +
    '<p style="margin:0 0 14px;font-size:14px;line-height:1.6;">Namaste <strong>' + escapeHtml_(name) + '</strong>,</p>' +
    '<p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#334155;">Your free registration for <strong>Startup Baithak — Edition #01</strong> is confirmed. Present this Entry Pass email at the venue gate.</p>' +
    '<div style="background:#FDFBF7;border:2px dashed #CBD5E1;border-radius:16px;padding:18px 20px;">' +
    '<div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#64748b;margin-bottom:4px;">Entry Pass ID</div>' +
    '<div style="font-family:monospace;font-size:24px;font-weight:800;color:#081730;letter-spacing:0.04em;margin-bottom:12px;">' + escapeHtml_(passId) + '</div>' +
    '<table style="width:100%;border-collapse:collapse;border-top:1px solid #E2E8F0;padding-top:8px;">' +
    '<tr><td style="padding:6px 0;color:#64748b;font-size:13px;">Pass Holder</td><td style="padding:6px 0;color:#0B1D3A;font-weight:700;font-size:13px;text-align:right;">' + escapeHtml_(name) + '</td></tr>' +
    '<tr><td style="padding:6px 0;color:#64748b;font-size:13px;">Category</td><td style="padding:6px 0;color:#FF7722;font-weight:800;font-size:13px;text-align:right;">' + escapeHtml_(tier) + ' (Free)</td></tr>' +
    '<tr><td style="padding:6px 0;color:#64748b;font-size:13px;">Phone</td><td style="padding:6px 0;color:#0B1D3A;font-weight:700;font-size:13px;text-align:right;">' + escapeHtml_(phone) + '</td></tr>' +
    founderRowsHtml +
    '</table></div>' +
    '<div style="margin-top:18px;border-top:1px solid #E2E8F0;padding-top:16px;">' +
    '<div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.12em;color:#FF7722;margin-bottom:8px;">Event Schedule &amp; Venue</div>' +
    '<table style="width:100%;border-collapse:collapse;font-size:13px;">' +
    '<tr><td style="padding:5px 0;color:#64748b;">Date</td><td style="padding:5px 0;font-weight:700;text-align:right;">Saturday, 26 December 2026</td></tr>' +
    '<tr><td style="padding:5px 0;color:#64748b;">Timing</td><td style="padding:5px 0;font-weight:700;text-align:right;">11:00 AM – 5:00 PM IST</td></tr>' +
    '<tr><td style="padding:5px 0;color:#64748b;vertical-align:top;">Venue</td><td style="padding:5px 0;font-weight:700;text-align:right;">Quad AI School of Technology<br><span style="font-weight:400;font-size:12px;color:#475569;">Gigaspace, Road No. 19, Rajeev Nagar, Digha Ghat, Patna 800024</span><br><a href="https://maps.app.goo.gl/ENPH5wFz1QtTFyGYA" style="color:#FF7722;font-size:12px;font-weight:700;text-decoration:none;">Open in Google Maps &rarr;</a></td></tr>' +
    '<tr><td style="padding:5px 0;color:#64748b;">Check-in Note</td><td style="padding:5px 0;font-weight:700;text-align:right;">Arrive 15–20 mins early with valid Photo ID</td></tr>' +
    '</table></div>' +
    categoryNextStepsHtml +
    '<p style="margin:18px 0 0;font-size:12px;line-height:1.6;color:#475569;">Please show this confirmation email (Pass ID: <strong>' + escapeHtml_(passId) + '</strong>) at check-in—website registration is mandatory for entry.</p>' +
    '<div style="margin-top:18px;">' +
    '<a href="https://maps.app.goo.gl/ENPH5wFz1QtTFyGYA" style="display:inline-block;background:#FF7722;color:#FFFFFF;font-weight:700;font-size:12px;padding:10px 16px;border-radius:10px;text-decoration:none;margin-right:8px;margin-bottom:8px;">Venue on Google Maps</a>' +
    '<a href="https://chat.whatsapp.com/Kva7794Ga2hEe2kpm3VYZ0?s=cl&p=a&iam=2" style="display:inline-block;background:#25D366;color:#081730;font-weight:700;font-size:12px;padding:10px 16px;border-radius:10px;text-decoration:none;margin-right:8px;margin-bottom:8px;">Join WhatsApp Community</a>' +
    '<a href="https://youtube.com/@startupbaithak?si=bQiMPuxjexK10aOs" style="display:inline-block;background:#081730;color:#FFFFFF;font-weight:700;font-size:12px;padding:10px 16px;border-radius:10px;text-decoration:none;margin-bottom:8px;">Watch on YouTube</a>' +
    '</div>' +
    '<p style="margin:18px 0 0;font-size:11px;color:#94A3B8;">Questions? Contact <a href="mailto:hello@startupbaithak.in" style="color:#FF7722;">hello@startupbaithak.in</a></p>' +
    '</div></div></div>';

  MailApp.sendEmail({
    to: recipient,
    replyTo: 'hello@startupbaithak.in',
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody
  });

  return { sent: true, reason: 'Email Sent' };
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

    let emailStatusNote = '';
    let emailSent = false;
    const isConfirmedReg = data.sendEmail === true || String(data.status || '').indexOf('Confirmed') === 0;
    if (isConfirmedReg && data.tier !== 'Guest Panelist / Investor') {
      try {
        const mailRes = sendConfirmationEmail_(data);
        emailSent = Boolean(mailRes.sent);
        emailStatusNote = mailRes.sent ? 'Confirmation Email Sent' : ('Email skipped: ' + mailRes.reason);
      } catch (mailErr) {
        emailStatusNote = 'Email error: ' + String(mailErr && mailErr.message ? mailErr.message : mailErr);
      }
    }

    const combinedIssue = [data.issueDetails || '', driveNote, emailStatusNote].filter(Boolean).join(' | ');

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
      .createTextOutput(JSON.stringify({ ok: true, updated: updated, passId: data.passId || '', emailSent: emailSent }))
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

// Adds a custom menu inside Google Sheets for one-click authorization & resending passes
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Startup Baithak')
    .addItem('Authorize Email Permissions', 'authorizePermissions')
    .addItem('Send Pass Emails to Pending Rows', 'sendMissingPassEmails')
    .addToUi();
}

// Sends pass emails to any confirmed registrants in the sheet who have not received one yet
function sendMissingPassEmails() {
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    Logger.log('No registration rows found.');
    return { sentCount: 0, skippedCount: 0 };
  }

  const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  let sentCount = 0;
  let skippedCount = 0;

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const passId = String(row[1] || '').trim();
    const name = String(row[2] || '').trim();
    const email = String(row[3] || '').trim();
    const phone = String(row[4] || '').trim();
    const startupName = String(row[5] || '').trim();
    const stage = String(row[6] || '').trim();
    const ideaSummary = String(row[7] || '').trim();
    const tier = String(row[8] || '').trim();
    const status = String(row[14] || '').trim();
    const issueNotes = String(row[15] || '').trim();

    if (!email || email.indexOf('@') === -1) {
      skippedCount++;
      continue;
    }
    if (tier === 'Guest Panelist / Investor' || status.indexOf('Initiated') === 0 || status.indexOf('Investor') !== -1) {
      skippedCount++;
      continue;
    }
    if (issueNotes.indexOf('Confirmation Email Sent') !== -1) {
      skippedCount++;
      continue;
    }

    try {
      const res = sendConfirmationEmail_({
        passId: passId || ('#SB-ROW-' + (i + 2)),
        name: name,
        email: email,
        phone: phone,
        startupName: startupName,
        stage: stage,
        ideaSummary: ideaSummary,
        tier: tier || 'Workshop & Audience Pass'
      });

      const cleanedParts = issueNotes
        .split('|')
        .map(function (s) { return s.trim(); })
        .filter(function (s) {
          return s && s.indexOf('Email error:') !== 0 && s.indexOf('Email skipped:') !== 0;
        });
      cleanedParts.push(res.sent ? 'Confirmation Email Sent' : ('Email skipped: ' + res.reason));
      sheet.getRange(i + 2, 16).setValue(cleanedParts.join(' | '));
      if (res.sent) sentCount++;
    } catch (err) {
      sheet.getRange(i + 2, 16).setValue('Email error: ' + String(err && err.message ? err.message : err));
      throw err;
    }
  }

  const summary = 'Sent ' + sentCount + ' pass email(s). Skipped ' + skippedCount + ' row(s).';
  Logger.log(summary);
  try {
    SpreadsheetApp.getUi().alert(summary);
  } catch (_) {}
  return { sentCount: sentCount, skippedCount: skippedCount };
}

// Public GET intentionally exposes ZERO sheet or screenshot data
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'Startup Baithak private collector active' }))
    .setMimeType(ContentService.MimeType.JSON);
}
