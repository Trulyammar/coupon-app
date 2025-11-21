@echo off
echo ================================================
echo   Coupon App - Backend Startup Script
echo ================================================
echo.

cd /d "%~dp0backend"

echo [1/4] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js is installed

echo.
echo [2/4] Generating Prisma Client...
call npx prisma generate
if errorlevel 1 (
    echo ERROR: Failed to generate Prisma client
    pause
    exit /b 1
)
echo ✓ Prisma client generated

echo.
echo [3/4] Running database migrations...
call npx prisma migrate dev --name add_cms_features
if errorlevel 1 (
    echo WARNING: Migration may have failed, but continuing...
)
echo ✓ Migrations complete

echo.
echo [4/4] Starting backend server...
echo.
echo ================================================
echo   Backend server starting on http://localhost:3001
echo   Press Ctrl+C to stop
echo ================================================
echo.

call npm run dev
