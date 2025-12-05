@echo off
REM Smart Student Attendance System - Quick Start Script for Windows

echo.
echo ========================================
echo Smart Student Attendance - Quick Start
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH
    echo Please install Node.js 16+ from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js found: 
node --version

REM Check if PostgreSQL is installed
psql --version >nul 2>&1
if errorlevel 1 (
    echo [WARNING] PostgreSQL might not be in PATH
    echo Make sure PostgreSQL 12+ is installed and running
    echo.
)

echo [OK] PostgreSQL check done
echo.

REM Create database
echo [STEP 1] Creating smart_attendance database...
psql -U postgres -c "CREATE DATABASE smart_attendance;" 2>nul
if errorlevel 1 (
    echo [WARNING] Database might already exist (this is OK)
)

echo [OK] Database created/verified
echo.

REM Setup Backend
echo [STEP 2] Setting up backend...
cd backend

if not exist node_modules (
    echo Installing backend dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] Failed to install backend dependencies
        pause
        exit /b 1
    )
)

REM Create .env file if doesn't exist
if not exist .env (
    echo Creating .env file from template...
    copy .env.example .env >nul
    echo [OK] .env file created. Please edit it with your database credentials if needed.
)

REM Run migrations
echo Running database migrations...
call npm run migrate
if errorlevel 1 (
    echo [ERROR] Database migration failed
    pause
    exit /b 1
)

REM Seed database
echo Seeding database with sample data...
call npm run seed
if errorlevel 1 (
    echo [WARNING] Database seeding had issues
)

echo [OK] Backend ready!
echo.

REM Setup Frontend
echo [STEP 3] Setting up frontend...
cd ..\frontend

if not exist node_modules (
    echo Installing frontend dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] Failed to install frontend dependencies
        pause
        exit /b 1
    )
)

echo [OK] Frontend ready!
echo.

REM Done
echo ========================================
echo ✅ Setup Complete!
echo ========================================
echo.
echo To start the application:
echo.
echo [Terminal 1 - Backend]:
echo   cd backend
echo   npm run dev
echo.
echo [Terminal 2 - Frontend]:
echo   cd frontend
echo   npm run dev
echo.
echo Then open: http://localhost:3000
echo.
echo Login Credentials:
echo   Teacher: NARASHIMA@cbit.edu.in / NARASHIMA
echo   Student: 242P1A0501@cbit.edu.in / 242P1A0501
echo.
echo For more help, see SETUP_GUIDE.md
echo.
pause
