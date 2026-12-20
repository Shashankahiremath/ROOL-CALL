@echo off
setlocal
cd /d "%~dp0"
title ROOL CALL - Multi-Theme Attendance Suite

echo ========================================================
echo      ROOL CALL - Multi-Theme Attendance Suite
echo   Themes: Galaxy ^| Modern Studio ^| Cosmic Pop ^| Supernova
echo ========================================================
echo.
echo Select starting theme (or switch anytime inside the app):
echo   [1] Default (Use saved / in-app theme switcher)
echo   [2] Galaxy Edition
echo   [3] Modern Studio
echo   [4] Cosmic Pop
echo   [5] Supernova Pastel
echo.

where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not found on your system!
    echo Please install Node.js from https://nodejs.org/ to run ROOL CALL.
    echo.
    pause
    exit /b 1
)

set "OPEN_PATH=/"
choice /C 12345 /N /T 4 /D 1 /M "Choose [1-5] (auto-launching [1] in 4s): "
if errorlevel 5 (
    set "OPEN_PATH=/?theme=supernova"
) else if errorlevel 4 (
    set "OPEN_PATH=/?theme=cosmic-pop"
) else if errorlevel 3 (
    set "OPEN_PATH=/?theme=modern"
) else if errorlevel 2 (
    set "OPEN_PATH=/?theme=galaxy"
)

echo.
echo Starting ROOL CALL server (%OPEN_PATH%)...
echo The app will automatically open in your default browser.
echo.
echo (Keep this window open while using the app)
echo ========================================================
echo.

:: Run Vite development server (auto-opens http://localhost:3000 with selected theme)
if "%OPEN_PATH%"=="/" (
    call npm.cmd run dev
) else (
    call npm.cmd run dev -- --open "%OPEN_PATH%"
)

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [Notice] Dev server exited. Attempting to launch preview server...
    call npm.cmd run preview
)

pause
