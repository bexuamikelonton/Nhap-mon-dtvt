# Định dạng dữ liệu gửi lên Cloud

Thiết bị gửi dữ liệu lên Google Apps Script bằng HTTP POST, nội dung dạng JSON.
Mỗi lần thả rác thành công tạo ra 1 bản ghi (record).

## 1. Ví dụ một bản ghi

```json
{
  "record_id": "BIN01-20261206-000123",
  "record_time": "2026-12-06T14:32:10+07:00",
  "label": "bottle",
  "confidence": 0.87,
  "inference_time_ms": 640,
  "compartment": 1
}
```

## 2. Giải thích từng trường

| Trường | Kiểu | Bắt buộc | Ý nghĩa | Ví dụ |
|---|---|---|---|---|
| record_id | chuỗi | Có | Mã duy nhất của bản ghi, dùng để chống ghi trùng khi gửi lại | BIN01-20261206-000123 |
| record_time | chuỗi | Có | Thời điểm phân loại, định dạng ISO 8601 kèm múi giờ | 2026-12-06T14:32:10+07:00 |
| label | chuỗi | Có | Nhãn do AI dự đoán: bottle, can, paper, none | bottle |
| confidence | số thực | Có | Độ tin cậy từ 0 đến 1 | 0.87 |
| inference_time_ms | số nguyên | Có | Thời gian suy luận của mô hình, đơn vị mili giây | 640 |
| compartment | số nguyên hoặc null | Có | Ngăn rác đã đưa vào: 1, 2, 3; null nếu không phân loại | 1 |

### Quy ước ngăn

| compartment | label tương ứng |
|---|---|
| 1 | bottle (chai nhựa) |
| 2 | can (lon kim loại) |
| 3 | paper (giấy) |
| null | độ tin cậy thấp hoặc nhãn none, không phân loại |

## 3. Quy tắc

- record_id: ghép mã thiết bị, ngày và số thứ tự tăng dần, không dùng lại.
- record_time: lấy từ NTP trên ESP32; nếu chưa đồng bộ giờ thì gửi null,
  server sẽ tự điền giờ nhận.
- Ngưỡng tin cậy tối thiểu để phân loại: 0.7 (chỉnh ở sheet Config).
- Gửi nhiều bản ghi một lần (khi bù dữ liệu sau mất mạng): đặt trong mảng "records".

```json
{ "device_id": "BIN01", "records": [ { ... }, { ... } ] }
```

## 4. Xác thực và phản hồi

- Token gửi trong tiêu đề hoặc trường "token" (không ghi token vào repo).
- Phản hồi thành công: { "ok": true, "saved": 1, "duplicate": 0 }
- Phản hồi lỗi: { "ok": false, "error": "invalid_token" }

| error | Ý nghĩa | Thiết bị cần làm |
|---|---|---|
| invalid_token | Sai token | Không gửi lại, báo lỗi |
| invalid_data | Thiếu hoặc sai trường | Ghi log, bỏ bản ghi |
| server_busy | Hết hạn mức hoặc quá tải | Gửi lại sau, giữ trong hàng đợi |

## 5. Cột trong sheet Log

record_id | record_time | label | confidence | inference_time_ms | compartment