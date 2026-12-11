@echo off
cd /d "%~dp0"

echo Stopping running Node processes...
powershell -NoProfile -ExecutionPolicy Bypass -Command "Stop-Process -Name node -Force -ErrorAction SilentlyContinue"

echo Removing .next cache...
powershell -NoProfile -ExecutionPolicy Bypass -Command "Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue"

echo Starting Next.js dev server...
npm run dev