@echo off
title Kasir Pintar POS - Online Tunnel (XAMPP)
echo ========================================================
echo   KASIR PINTAR POS - ONLINE VIA CLOUDFLARE TUNNEL
echo ========================================================
echo.
echo Pastikan MySQL di XAMPP Control Panel sudah berstatus Running!
echo.

netstat -ano | findstr ":5000 " | findstr "LISTENING" >nul
if errorlevel 1 (
  echo [1/2] Menjalankan server backend di port 5000...
  start "Kasir Pintar Backend" cmd /k "cd /d "%~dp0backend" && npm start"
  timeout /t 4 /nobreak >nul
) else (
  echo [1/2] Server backend sudah berjalan di port 5000.
)

if not exist "%LOCALAPPDATA%\cloudflared\cloudflared.exe" (
  echo [ERROR] cloudflared.exe tidak ditemukan di %LOCALAPPDATA%\cloudflared\
  pause
  exit /b 1
)

echo [2/2] Membuka link internet publik (tunggu muncul https://....trycloudflare.com)...
echo       Jangan tutup jendela ini selama website digunakan.
echo.
"%LOCALAPPDATA%\cloudflared\cloudflared.exe" tunnel --url http://localhost:5000
pause
