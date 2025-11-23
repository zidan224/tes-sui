@echo off
REM Quick Start Script untuk Zidan Token Web App (Windows)
REM Menginstall dependencies & menjalankan aplikasi

echo.
echo ^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*
echo   Zidan Token Web App - Quick Start (Windows)
echo ^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*^*
echo.

REM Check Node.js
echo Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js not found. Please install Node.js v16+
    pause
    exit /b 1
)
echo OK: Node.js installed
echo.

REM Check npm
echo Checking npm...
npm --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm not found. Please install npm
    pause
    exit /b 1
)
echo OK: npm installed
echo.

REM Install Backend
echo Installing Backend Dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)
echo OK: Backend dependencies installed
cd ..
echo.

REM Install Frontend
echo Installing Frontend Dependencies...
cd frontend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)
echo OK: Frontend dependencies installed
cd ..
echo.

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Next Steps:
echo.
echo 1. Open Command Prompt 1, run:
echo    cd backend ^& npm start
echo.
echo 2. Open Command Prompt 2, run:
echo    cd frontend ^& npm start
echo.
echo 3. Open browser: http://localhost:3000
echo.
echo Documentation:
echo   - README.md - Dokumentasi lengkap
echo   - SETUP_GUIDE.md - Panduan setup
echo   - PROJECT_SUMMARY.md - Ringkasan project
echo.
pause
