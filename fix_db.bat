@echo off
echo Fixing Database Schema...
cd backend
call npm install
if %errorlevel% neq 0 echo Warning: npm install failed.
call npx prisma generate
if %errorlevel% neq 0 echo Error: prisma generate failed.
call npx prisma migrate dev --name sync_schema
if %errorlevel% neq 0 echo Error: prisma migrate failed.
echo Done.
pause
