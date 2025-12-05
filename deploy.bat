@echo off
REM Smart Attendance System - Deployment Script for Windows
REM This script helps you deploy to GitHub

echo.
echo 🚀 Smart Attendance System - GitHub Deployment
echo ==============================================
echo.

REM Check if git is initialized
if not exist ".git" (
    echo 📦 Initializing git repository...
    git init
    echo ✅ Git repository initialized
)

REM Check if remote exists
git remote show origin >nul 2>&1
if errorlevel 1 (
    echo.
    echo ⚠️  No GitHub remote found!
    echo.
    echo To add your GitHub repository:
    echo 1. Create a new repository on GitHub
    echo 2. Run: git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    echo 3. Run this script again
    echo.
    set /p add_remote="Do you want to add a remote now? (y/n): "
    if /i "%add_remote%"=="y" (
        set /p repo_url="Enter your GitHub repository URL: "
        git remote add origin "%repo_url%"
        echo ✅ Remote added: %repo_url%
    ) else (
        echo Exiting. Add remote manually and run again.
        exit /b 1
    )
)

REM Add all files
echo.
echo 📝 Adding files to git...
git add .
echo ✅ Files added

REM Check if there are changes to commit
git diff --staged --quiet >nul 2>&1
if errorlevel 1 (
    echo.
    set /p commit_msg="Enter commit message (or press Enter for default): "
    if "%commit_msg%"=="" set commit_msg=Deploy Smart Attendance System
    
    echo 💾 Committing changes...
    git commit -m "%commit_msg%"
    echo ✅ Changes committed
) else (
    echo ℹ️  No changes to commit
)

REM Push to GitHub
echo.
set /p push_confirm="Push to GitHub? (y/n): "
if /i "%push_confirm%"=="y" (
    echo 📤 Pushing to GitHub...
    
    REM Get current branch name
    for /f "tokens=2" %%b in ('git branch --show-current 2^>nul') do set branch=%%b
    if "%branch%"=="" set branch=main
    
    REM Try to push
    git push -u origin %branch%
    if errorlevel 1 (
        echo.
        echo ❌ Failed to push. Check your remote URL and permissions.
    ) else (
        echo.
        echo ✅ Successfully pushed to GitHub!
        echo.
        echo 📋 Next steps:
        echo 1. Deploy backend to Railway or Render
        echo 2. Deploy frontend to Vercel or Netlify
        echo 3. Set VITE_API_URL environment variable in frontend
        echo.
        echo See DEPLOYMENT.md for detailed instructions
    )
) else (
    echo ℹ️  Skipping push. Run 'git push' manually when ready.
)

echo.
echo ✨ Done!
pause

