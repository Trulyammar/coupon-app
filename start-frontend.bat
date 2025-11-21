@echo off
echo ================================================
echo   Coupon App - Frontend Startup Script
echo ================================================
echo.

cd /d "%~dp0frontend"

echo [1/2] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js is installed

echo.
echo [2/2] Starting frontend server...
echo.
echo ================================================
echo   Frontend server starting on http://localhost:3000
echo   Press Ctrl+C to stop
echo ================================================
echo.

call npm run dev
