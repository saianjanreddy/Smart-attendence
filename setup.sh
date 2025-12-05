#!/bin/bash

# Smart Student Attendance System - Quick Start Script for Mac/Linux

echo ""
echo "========================================"
echo "Smart Student Attendance - Quick Start"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed"
    echo "Please install Node.js 16+ from https://nodejs.org/"
    exit 1
fi

echo "[OK] Node.js found:"
node --version
echo ""

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "[WARNING] PostgreSQL might not be installed"
    echo "Make sure PostgreSQL 12+ is installed and running"
    echo ""
fi

# Create database
echo "[STEP 1] Creating smart_attendance database..."
psql -U postgres -c "CREATE DATABASE smart_attendance;" 2>/dev/null || echo "[OK] Database exists or created"
echo ""

# Setup Backend
echo "[STEP 2] Setting up backend..."
cd backend

if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "[ERROR] Failed to install backend dependencies"
        exit 1
    fi
fi

# Create .env file if doesn't exist
if [ ! -f ".env" ]; then
    echo "Creating .env file from template..."
    cp .env.example .env
    echo "[OK] .env file created"
fi

# Run migrations
echo "Running database migrations..."
npm run migrate
if [ $? -ne 0 ]; then
    echo "[ERROR] Database migration failed"
    exit 1
fi

# Seed database
echo "Seeding database with sample data..."
npm run seed

echo "[OK] Backend ready!"
echo ""

# Setup Frontend
echo "[STEP 3] Setting up frontend..."
cd ../frontend

if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "[ERROR] Failed to install frontend dependencies"
        exit 1
    fi
fi

echo "[OK] Frontend ready!"
echo ""

# Done
echo "========================================"
echo "✅ Setup Complete!"
echo "========================================"
echo ""
echo "To start the application:"
echo ""
echo "[Terminal 1 - Backend]:"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "[Terminal 2 - Frontend]:"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "Then open: http://localhost:3000"
echo ""
echo "Login Credentials:"
echo "  Teacher: NARASHIMA@cbit.edu.in / NARASHIMA"
echo "  Student: 242P1A0501@cbit.edu.in / 242P1A0501"
echo ""
echo "For more help, see SETUP_GUIDE.md"
echo ""
