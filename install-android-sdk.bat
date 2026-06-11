@echo off
chcp 65001 >nul 2>&1
title Install Android SDK
color 0A
cls

echo ============================================
echo   Cai dat Android SDK (Command Line Tools)
echo ============================================
echo.

set "SDK_DIR=%USERPROFILE%\android-sdk"
set "CMDTOOLS_ZIP=%TEMP%\cmdline-tools.zip"
set "CMDTOOLS_URL=https://dl.google.com/android/repository/commandlinetools-win-11076708_latest.zip"

echo [1/4] Dang tai Android SDK Command Line Tools...
powershell -Command "Invoke-WebRequest -Uri '%CMDTOOLS_URL%' -OutFile '%CMDTOOLS_ZIP%'"
if not exist "%CMDTOOLS_ZIP%" (
    echo [LOI] Khong the tai file!
    pause
    exit /b 1
)

echo [2/4] Dang giai nen...
if not exist "%SDK_DIR%" mkdir "%SDK_DIR%"
powershell -Command "Expand-Archive -Path '%CMDTOOLS_ZIP%' -DestinationPath '%SDK_DIR%' -Force"
move "%SDK_DIR%\cmdline-tools" "%SDK_DIR%\latest"
mkdir "%SDK_DIR%\cmdline-tools"
move "%SDK_DIR%\latest" "%SDK_DIR%\cmdline-tools\latest"

echo [3/4] Dang cai dat platform va build-tools...
set "PATH=%SDK_DIR%\cmdline-tools\latest\bin;%PATH%"
set "ANDROID_HOME=%SDK_DIR%"
setx ANDROID_HOME "%SDK_DIR%" >nul 2>&1

yes | sdkmanager --licenses >nul 2>&1
sdkmanager "platforms;android-33" "build-tools;33.0.0" "platform-tools" >nul 2>&1

echo [4/4] Hoan tat!
echo.
echo ANDROID_HOME: %SDK_DIR%
echo.
echo [OK] Da cai dat xong Android SDK!
echo Bay gio ban co the chay build-apk.bat de build APK
pause
