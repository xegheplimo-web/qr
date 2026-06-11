# 🇻🇳 VietQR Generator

Tạo mã QR chuyển khoản ngân hàng Việt Nam nhanh chóng.

## 🚀 Khởi động nhanh

### Cách 1: Click đúp file `start.bat`
```
start.bat
```

### Cách 2: Mở trực tiếp file `index.html`

### Cách 3: Dùng PHP (nếu cần)
```bash
php example.php
```

## 📋 Hướng dẫn sử dụng

1. **Chọn ngân hàng** - Click vào logo ngân hàng hoặc tìm kiếm
2. **Nhập số tài khoản** - Số TK của người nhận
3. **Nhập số tiền** - Định dạng: `10.000.000` (tùy chọn)
4. **Nhập nội dung** - VD: `Chuyen tien` (tùy chọn)
5. **Click "Tạo VietQR"** - Tạo mã QR

## 🏦 Hỗ trợ 65 ngân hàng

- Vietcombank, BIDV, VietinBank, Agribank
- Techcombank, ACB, MB Bank, VPBank
- Sacombank, HDBank, TPBank, VIB
- MoMo, CAKE, Timo, ViettelMoney
- Và 50+ ngân hàng khác

## 📁 Cấu trúc thư mục

```
vietqr-generator/
├── index.html      # Giao diện web chính
├── example.php     # Ví dụ PHP
├── start.bat       # File khởi động Windows
├── composer.json   # Dependencies PHP
└── vendor/         # Thư viện PHP
```

## 📝 Lưu ý

- API VietQR chính thức: https://api.vietqr.io
- Logo CDN: https://cdn.vietqr.io/img/
- QR Code được tạo theo chuẩn EMVCo

## 🎯 Yêu cầu

- Windows 7/8/10/11
- Trình duyệt web (Chrome, Edge, Firefox)
- Kết nối Internet (để tải logo và tạo QR)
