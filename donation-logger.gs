// ============================================================
// Eegeesiak Campaign — Donor Logger (Google Apps Script)
// ============================================================
// 1. Open https://sheets.google.com and create a new sheet
//    named "Eegeesiak Donations"
// 2. Add this header row in row 1:
//    Timestamp | Name | Address | Email | Phone | Amount | Payment Method | Confirmation Code | Page URL | User Agent
// 3. Click Extensions → Apps Script
// 4. Delete the default code, paste THIS file
// 5. Save (disk icon), name the project "Donation Logger"
// 6. Click Deploy → New Deployment
//    - Type: Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 7. Click Deploy, authorize when prompted
// 8. Copy the Web App URL it gives you
// 9. Paste that URL into index.html, replacing
//    PASTE_GOOGLE_APPS_SCRIPT_URL_HERE
// ============================================================

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.address || '',
      data.email || '',
      data.phone || '',
      data.amount || '',
      data.paymentMethod || '',
      data.confirmationCode || '',
      data.pageUrl || '',
      data.userAgent || ''
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput("Donation logger is live.");
}
