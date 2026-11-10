@echo off
cd /d "%~dp0"
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
 echo Node.js is not installed. Download Node.js from https://nodejs.org/
 pause
 exit /b 1
)
if not exist node_modules (
 echo Installing dependencies...
 call npm install
 if %ERRORLEVEL% NEQ 0 (pause & exit /b 1)
)
echo Starting SIDELINE development server...
call npm run dev
pause
