@echo off
cd /d "%~dp0"

if not exist node_modules (
  echo Installing dependencies...
  set PUPPETEER_SKIP_DOWNLOAD=1
  npm install
)

echo Starting demo server...
node server.js
pause
