const SHEET_NAME = "Logs";

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["ID", "TIMESTAMP", "LOAI RAC", "COMPARTMENT", "RESPONSE TIME", "THE TICH CHIEM", "ANH"]);
  }
  return sheet;
}

// Nhan JSON tu ESP32 gui len
function doPost(e) {
  const data = JSON.parse(e.postData.contents || "{}");
  const sheet = getSheet();
  const id = Math.max(1, sheet.getLastRow());
  const time = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");

  sheet.appendRow([
    id,
    time,
    data.loai_rac || "",
    String(data.compartment || ""),
    data.response_time || "",
    data.the_tich_chiem || "",
    data.anh || ""
  ]);

  return ContentService.createTextOutput("OK");
}

// Mo giao dien Web
function doGet() {
  return HtmlService.createHtmlOutputFromFile("Index").setTitle("Phan loai rac IoT");
}

// Lay du lieu cho giao dien Web
function getData() {
  const sheet = getSheet();
  const lastRow = sheet.getLastRow();
  const bins = { "1": 0, "2": 0, "3": 0 };
  const logs = [];

  if (lastRow <= 1) return { bins: bins, logs: logs };

  const rows = sheet.getRange(2, 1, lastRow - 1, 7).getDisplayValues();

  // Lay % day moi nhat cua tung ngan 1, 2, 3
  for (let i = 0; i < rows.length; i++) {
    const comp = rows[i][3].trim();
    const pct = parseFloat(rows[i][5].replace("%", ""));
    if (comp in bins && !isNaN(pct)) {
      bins[comp] = Math.max(0, Math.min(100, pct));
    }
  }

  // Lay 20 dong log moi nhat
  const start = Math.max(0, rows.length - 20);
  for (let i = rows.length - 1; i >= start; i--) {
    logs.push(rows[i]);
  }

  return { bins: bins, logs: logs };
}
