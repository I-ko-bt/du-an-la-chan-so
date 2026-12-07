@echo off
chcp 65001 >nul
REM Chay may chu La Chan So (Gemini AI + Supabase hoac file ma hoa)
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Chua cai Node.js. Hay tai ban LTS (22 tro len^) tai https://nodejs.org roi chay lai file nay.
  pause
  exit /b 1
)
for /f "tokens=1 delims=v." %%v in ('node -v') do set NODEMAJOR=%%v
if %NODEMAJOR% LSS 22 (
  echo Node.js cua ban qua cu. Can ban 22 tro len. Tai ban LTS moi tai https://nodejs.org
  pause
  exit /b 1
)
if not exist ".env" (
  if exist ".env.example" copy ".env.example" ".env" >nul
  echo Da tao file .env tu .env.example. Mo .env bang Notepad de dien khoa Gemini va DATABASE_URL.
)
if not exist "node_modules\@google\genai" (
  echo Dang cai thu vien lan dau (can Internet, mat khoang 1 phut^)...
  call npm install --no-audit --no-fund
  if errorlevel 1 (
    echo Cai thu vien that bai. Kiem tra mang roi chay lai file nay.
    pause
    exit /b 1
  )
)
if not exist "node_modules\pg" call npm install --no-audit --no-fund
if not exist "node_modules\nodemailer" call npm install --no-audit --no-fund

set "APP_ORIGIN="
if exist ".env" (
  for /f "usebackq eol=# tokens=1,* delims==" %%A in (".env") do (
    if /i "%%A"=="APP_ORIGIN" set "APP_ORIGIN=%%B"
  )
)
for /f "tokens=* delims= " %%A in ("%APP_ORIGIN%") do set "APP_ORIGIN=%%A"

start "" http://localhost:8686/index.html
if defined APP_ORIGIN start "" "%APP_ORIGIN%"
node server.js
pause