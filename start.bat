@echo off
chcp 65001 >nul
where node >nul 2>nul || (echo Установите Node.js с https://nodejs.org и запустите снова & pause & exit /b)
if not exist node_modules call npm install
start "" http://localhost:3000
call npm run dev
pause
