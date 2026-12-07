@echo off
chcp 65001 >nul
REM Nap bo bao cao Dong Nai (data\bao-cao-dong-nai.json) vao CSDL
REM Hay TAT may chu (dong cua so start-server) truoc khi chay file nay.
cd /d "%~dp0"
node server.js --nap-du-lieu
pause
