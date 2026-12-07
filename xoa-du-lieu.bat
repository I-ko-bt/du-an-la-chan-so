@echo off
chcp 65001 >nul
REM Xoa bo bao cao Dong Nai da nap (khong xoa bao cao nguoi dung gui that)
REM Hay TAT may chu (dong cua so start-server) truoc khi chay file nay.
cd /d "%~dp0"
node server.js --xoa-du-lieu
pause
