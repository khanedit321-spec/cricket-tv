@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js install nahi hai. README_URDU.txt mein steps dekhein.
  pause
  exit /b 1
)
echo Dependencies install ho rahi hain...
npm install
if errorlevel 1 pause & exit /b 1
start "Cricket TV" http://localhost:8080
echo Cricket TV server chal raha hai. Is window ko band na karein.
npm start
pause
