# 🚀 Build APK voi Android Studio

## Buoc 1: Mo Project

1. Trong Android Studio, click **"Open"**
2. Duyet den: `D:\qr\vietqr-generator\android`
3. Click **OK**

## Buoc 2: Doi Gradle Sync

- Android Studio se hien thi thanh progress o duoi
- Doi den khi thay **"Sync Finished"** hoac **"BUILD SUCCESSFUL"**
- Neu hoi update Gradle, click **"Update"**

## Buoc 3: Build APK

1. Menu tren cung: **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. Hoac phim tat: `Ctrl + Shift + F10` (Windows)

## Buoc 4: Lay APK

- Android Studio se hien thi thong bao "APK(s) generated successfully"
- Click vao link **"locate"** trong thong bao
- Hoac tim tai: `D:\qr\vietqr-generator\android\app\build\outputs\apk\debug\app-debug.apk`

## Buoc 5: Cai dat vao dien thoai

1. Copy file `app-debug.apk` vao dien thoai (USB/Bluetooth/Zalo)
2. Tren dien thoai: Bat "Unknown Sources" trong Settings > Security
3. Cai dat APK

## 🎯 Ho tro kien truc

APK da cau hinh ho tro TAT CA:
- arm64-v8a (Samsung, Xiaomi, Oppo moi)
- armeabi-v7a (Android cu)
- x86/x86_64 (May ao, tablet Intel)
