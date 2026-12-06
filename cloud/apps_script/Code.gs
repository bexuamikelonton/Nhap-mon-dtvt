function doPost(e) {

  if (!e || !e.postData || !e.postData.contents) {
    return ContentService.createTextOutput("Khong co du lieu");
  }


  var data = JSON.parse(e.postData.contents);

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRow = sheet.getLastRow();
  var id = (lastRow < 1) ? 1 : lastRow;
  var timestamp = Utilities.formatDate(new Date(), "GMT+7", "yyyy-MM-dd HH:mm:ss");

  var loaiRac = data.loai_rac || "";
  var compartment = data.compartment || "";
  var responseTime = data.response_time || "";
  var PhanTramThungRac = data.phan_tram_trong || "";
  var Anh = data.anh || "";

  sheet.appendRow([id, timestamp, loaiRac, compartment, responseTime, PhanTramThungRac, Anh]);
  return ContentService.createTextOutput("OK - ID: " + id);
}
