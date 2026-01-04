@echo off
REM VerifyChain Frontend Setup Script for Windows

echo ================================
echo VerifyChain Frontend Setup
echo ================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js 18+ from https://nodejs.org
    pause
    exit /b 1
)

echo [OK] Node.js detected: 
node -v
echo [OK] npm detected:
npm -v
echo.

REM Install dependencies
echo [INFO] Installing dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)

echo [OK] Dependencies installed successfully
echo.

REM Create .env file if it doesn't exist
if not exist .env (
    echo [INFO] Creating .env file...
    copy .env.example .env >nul
    echo [OK] .env file created
    echo [WARNING] Please update VITE_API_URL in .env with your backend URL
) else (
    echo [OK] .env file already exists
)

echo.
echo ================================
echo Setup Complete!
echo ================================
echo.
echo Next steps:
echo 1. Update .env with your backend API URL
echo 2. Run 'npm run dev' to start development server
echo 3. Open http://localhost:3000 in your browser
echo.
echo Documentation:
echo   - README.md         - Main documentation
echo   - SETUP_GUIDE.md    - Detailed setup guide
echo   - COMPONENTS.md     - Component documentation
echo   - SITEMAP.md        - Application structure
echo.
echo Happy coding!
echo.
pause
