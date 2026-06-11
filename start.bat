@echo off
chcp 65001 >nul 2>&1
title VietQR Generator
color 0A
cls

echo ============================================
echo   VietQR Generator v1.0
echo   Tao ma QR chuyen khoan ngan hang VN
echo ============================================
echo.

if not exist "index.html" (
    echo [LOI] Khong tim thay file index.html
    pause
    exit /b 1
)

echo [OK] Da tim thay ung dung
echo.

set "BROWSER="

if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    set "BROWSER=C:\Program Files\Google\Chrome\Application\chrome.exe"
    goto launch
)

if exist "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" (
    set "BROWSER=C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
    goto launch
)

if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
    set "BROWSER=C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
    goto launch
)

if exist "C:\Program Files\Microsoft\Edge\Application\msedge.exe" (
    set "BROWSER=C:\Program Files\Microsoft\Edge\Application\msedge.exe"
    goto launch
)

if exist "C:\Program Files\Mozilla Firefox\firefox.exe" (
    set "BROWSER=C:\Program Files\Mozilla Firefox\firefox.exe"
    goto launch
)

:launch
echo.
echo [OK] Dang khoi dong VietQR Generator...
echo.

if defined BROWSER (
    start "" "%BROWSER%" "%~dp0index.html"
) else (
    start "" "%~dp0index.html"
)

echo [OK] Da mo VietQR Generator!
echo.
echo Huong dan su dung:
echo  1. Chon ngan hang tu danh sach
echo  2. Nhap so tai khoan
echo  3. Nhap so tien (tuy chon)
echo  4. Nhap noi dung chuyen khoan (tuy chon)
echo  5. Nhan "Tao VietQR" de tao ma QR
echo.
ping -n 4 127.0.0.1 >nul
exit /b 0
