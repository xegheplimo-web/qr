# 🚀 Build APK Android - Huong Dan Chi Tiet

## Tuy chon 1: PWA (Khuyen nghi) - Khong can APK

### Cai dat ngay tren dien thoai
1. Mo Chrome/Edge tren dien thoai
2. Truy cap: `file:///D:/qr/vietqr-generator/index.html` (hoac host local)
3. Bam menu (3 cham) -> "Them vao man hinh chinh"
4. Xong! App VietQR xuat hien tren home screen

---

## Tuy chon 2: Cai Android SDK + Build APK tren may nay

### Buoc 1: Cai Android SDK
```bat
install-android-sdk.bat
```
Script se tu dong:
- Tai Android SDK Command Line Tools (~150MB)
- Cai dat Platform Android 33 + Build Tools
- Thiet lap bien moi truong ANDROID_HOME

### Buoc 2: Build APK
```bat
build-apk.bat
```

APK se xuat hien tai:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

### Buoc 3: Cai dat vao dien thoai
- Copy `app-debug.apk` vao dien thoai
- Bat "Unknown Sources" trong Settings
- Cai dat APK

---

## Tuy chon 3: Dung Android Studio (Don gian nhat)

### Yeu cau
- Android Studio (tai tu https://developer.android.com/studio)

### Cac buoc

1. **Mo Android Studio**
   ```
   File -> Open -> Chon thu muc D:\qr\vietqr-generator\android
   ```

2. **Doi Gradle Sync**
   - Studio tu dong tai dependencies
   - Doi den khi thay "Sync Finished"

3. **Build APK**
   ```
   Build -> Build Bundle(s) / APK(s) -> Build APK(s)
   ```

4. **Lay APK**
   - APK xuat hien tai: `android/app/build/outputs/apk/debug/app-debug.apk`
   - Hoac bam vao thong bao "Locate" ben duoi

5. **Cai dat vao dien thoai**
   - Copy APK vao dien thoai qua USB/Bluetooth/Zalo
   - Cai dat

---

## 📱 Ho tro he dieu hanh Android

APK da duoc cau hinh ho tro TAT CA cac kien truc:

| Kien truc | Thiet bi |
|-----------|----------|
| arm64-v8a | Samsung Galaxy S8+, S21, Xiaomi (hau het dien thoai moi) |
| armeabi-v7a | Dien thoai Android cu (2015-2019) |
| x86 | May ao Android, mot so may Trung Quoc |
| x86_64 | May ao Android, tablet Intel |

---

## 🔧 Cap nhat app

### Cap nhat noi dung web
```bat
npx cap sync android
```
Sau do build lai APK.

---

## � Lich su phien ban

### v1.0
- Tao QR VietQR chuan EMVCo
- Ho tro 65 ngan hang tu API VietQR
- Tim kiem ngan hang
- Dinh dang so tien co dau cham
- Hien thi logo ngan hang tu CDN
