# Định dạng dữ liệu gửi lên Cloud

Thiết bị gửi dữ liệu lên Google Apps Script bằng phương thức `HTTP POST` (`Content-Type: application/json`), tự động theo chuyển hướng (`Follow Redirects`). Mỗi lần phân loại rác tạo ra 1 bản ghi (record).

## 1. Endpoint

```text
[https://script.google.com/macros/s/AKfycbx7paxwz3VTjm2sO24tUTatAyTbCfpGPN6sMZIldXD5POSQMBuAs7KKhBDeRlFiDxjS/exec](https://script.google.com/macros/s/AKfycbx7paxwz3VTjm2sO24tUTatAyTbCfpGPN6sMZIldXD5POSQMBuAs7KKhBDeRlFiDxjS/exec)
```

## 2. Ví dụ một bản ghi gửi lên

```json
{
  "loai_rac": "bottle",
  "compartment": 1,
  "response_time": "640ms",
  "phan_tram_trong": "75.5%",
  "anh": "<chuỗi_base64>"
}
```

## 3. Giải thích từng trường

| Trường | Kiểu | Bắt buộc | Ý nghĩa | Ví dụ |
|---|---|---|---|---|
| `loai_rac` | chuỗi | Có | Nhãn loại rác phân loại được (`bottle`, `can`, `paper`, `none`) | `"bottle"` |
| `compartment` | số nguyên hoặc chuỗi | Có | Ngăn rác đã đưa vào (`1`, `2`, `3`; để rỗng `""` nếu không phân loại) | `1` |
| `response_time` | chuỗi | Có | Tổng thời gian xử lý/suy luận | `"640ms"` |
| `phan_tram_trong` | chuỗi | Có | Tỷ lệ phần trăm độ trống còn lại của thùng rác | `"75.5%"` |
| `anh` | chuỗi | Không | Dữ liệu ảnh chụp dạng chuỗi Base64 (truyền `""` nếu không gửi ảnh) | `""` |

### Quy ước ngăn (`compartment`)

| `compartment` | `loai_rac` tương ứng |
|---|---|
| `1` | `bottle` (chai nhựa) |
| `2` | `can` (lon kim loại) |
| `3` | `paper` (giấy) |
| `""` | Độ tin cậy thấp hoặc nhãn `none`, không phân loại |

## 4. Quy tắc xử lý & Phản hồi từ Server

- **Tự động sinh trường hệ thống:** Thiết bị không cần gửi `ID` và `TIMESTAMP`; server Google Apps Script sẽ tự động đánh số thứ tự `ID` theo dòng và ghi nhận thời gian thực theo múi giờ Việt Nam (`GMT+7`, định dạng `yyyy-MM-dd HH:mm:ss`).
- **Xử lý trường thiếu:** Nếu thiếu trường nào trong JSON, server tự gán giá trị rỗng `""` cho cột đó.
- **Phản hồi từ server (dạng plain text):**
  - **Thành công:** `OK - ID: <số_thứ_tự>` (ví dụ: `OK - ID: 1`)
  - **Thiếu body dữ liệu:** `Khong co du lieu`

## 5. Cấu trúc cột trong Google Sheet

```text
ID | TIMESTAMP | LOAI RAC | COMPARTMENT | RESPONSE TIME | PHAN TRAM TRONG CUA THUNG RAC | ANH
```
