@echo off
chcp 65001 >nul 2>&1
title Build VietQR APK
color 0A
cls

echo ============================================
echo   VietQR Generator - Build APK
echo ============================================
echo.

if not exist "android" (
    echo [LOI] Khong tim thay thu muc android.
    echo Vui long chay setup truoc!
    pause
    exit /b 1
)

if "%ANDROID_HOME%"=="" (
    echo [CANH BAO] ANDROID_HOME chua duoc thiet lap!
    echo Vui long thiet lap bien moi truong ANDROID_HOME hoac mo Android Studio de build.
    echo.
    echo Huong dan:
    echo  1. Cai Android Studio
    echo  2. Mo Android Studio -> File -> Open -> Chon thu muc android
    echo  3. Build -> Build Bundle/APK -> Build APK
    pause
    exit /b 1
)

echo [OK] Dang build APK...
cd android
gradlew assembleDebug

echo.
if exist "app\build\outputs\apk\debug\app-debug.apk" (
    echo [OK] Build thanh cong!
    echo [OK] APK tai: app\build\outputs\apk\debug\app-debug.apk
) else (
    echo [LOI] Build that bai!
)
pause
