#!/bin/bash

# Smart Attendance System - Deployment Script
# This script helps you deploy to GitHub

echo "🚀 Smart Attendance System - GitHub Deployment"
echo "=============================================="
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
    echo "✅ Git repository initialized"
fi

# Check if remote exists
if ! git remote | grep -q origin; then
    echo ""
    echo "⚠️  No GitHub remote found!"
    echo ""
    echo "To add your GitHub repository:"
    echo "1. Create a new repository on GitHub"
    echo "2. Run: git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"
    echo "3. Run this script again"
    echo ""
    read -p "Do you want to add a remote now? (y/n) " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        read -p "Enter your GitHub repository URL: " repo_url
        git remote add origin "$repo_url"
        echo "✅ Remote added: $repo_url"
    else
        echo "Exiting. Add remote manually and run again."
        exit 1
    fi
fi

# Add all files
echo ""
echo "📝 Adding files to git..."
git add .
echo "✅ Files added"

# Check if there are changes to commit
if git diff --staged --quiet; then
    echo "ℹ️  No changes to commit"
else
    echo ""
    read -p "Enter commit message (or press Enter for default): " commit_msg
    if [ -z "$commit_msg" ]; then
        commit_msg="Deploy Smart Attendance System"
    fi
    
    echo "💾 Committing changes..."
    git commit -m "$commit_msg"
    echo "✅ Changes committed"
fi

# Push to GitHub
echo ""
read -p "Push to GitHub? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "📤 Pushing to GitHub..."
    
    # Get current branch name
    branch=$(git branch --show-current 2>/dev/null || echo "main")
    
    # Try to push
    if git push -u origin "$branch"; then
        echo ""
        echo "✅ Successfully pushed to GitHub!"
        echo ""
        echo "📋 Next steps:"
        echo "1. Deploy backend to Railway or Render"
        echo "2. Deploy frontend to Vercel or Netlify"
        echo "3. Set VITE_API_URL environment variable in frontend"
        echo ""
        echo "See DEPLOYMENT.md for detailed instructions"
    else
        echo ""
        echo "❌ Failed to push. Check your remote URL and permissions."
    fi
else
    echo "ℹ️  Skipping push. Run 'git push' manually when ready."
fi

echo ""
echo "✨ Done!"

