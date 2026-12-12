# Cloud — Google Apps Script & Web Dashboard

## Cấu trúc

```text
cloud/
├── apps_script/
│   ├── Code.gs      # Backend nhận JSON (doPost), ghi Google Sheet và cung cấp dữ liệu (getData)
│   └── Index.html   # Giao diện Web: bên trái 3 thùng rác theo %, bên phải bảng Logs
└── README.md
```

## Hướng dẫn gửi dữ liệu

- **Phương thức:** `POST`
- **Base_url:** `https://script.google.com/macros/s/AKfycbyMFygeCiw99gQ6poFCc2wWWH8__6NmWGmopUaODoX0AAjoi8jJGvrpxnIqYkzP3OKD3Q/exec`
- **Header:** `Content-Type: application/json`
- **Cấu trúc mẫu:**

```json
{
  "loai_rac": "Nhua tai che",
  "compartment": "1",
  "response_time": "450ms",
  "the_tich_chiem": "80.5%",
  "anh": "Du lieu anh"
}
```

- **Lưu ý (ESP32 `HTTPClient`):** Cần bật chế độ tắt tự chuyển hướng (`http.setFollowRedirects(HTTPC_DISABLE_FOLLOW_REDIRECTS);` — *disable follow redirect*), và coi mã phản hồi `302` hoặc `200` là gửi thành công.

## Cấu trúc cột trên Google Sheet (`Logs`)

`ID | TIMESTAMP | LOAI RAC | COMPARTMENT | RESPONSE TIME | THE TICH CHIEM | ANH`
