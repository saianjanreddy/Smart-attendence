# 🚀 GitHub Pages Quick Start

Deploy your Smart Attendance System to GitHub Pages in 3 steps!

## Step 1: Push to GitHub

```bash
git add .
git commit -m "Setup GitHub Pages"
git push origin main
```

## Step 2: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Source: **GitHub Actions**
4. Save

## Step 3: Wait for Deployment

1. Go to **Actions** tab
2. Watch the workflow run (takes 2-3 minutes)
3. When done, your site is live at:

```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

## ✅ That's It!

Your site will automatically deploy every time you push to `main`.

## 🔧 Optional: Connect Backend

If you have a backend deployed:

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Add secret: `VITE_API_URL` = `https://your-backend-url.com/api`
3. Push again to redeploy

## 📖 Full Guide

See `GITHUB_PAGES_SETUP.md` for detailed instructions.

