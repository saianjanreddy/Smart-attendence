# GitHub Pages Deployment Guide

This guide will help you deploy your Smart Attendance System to GitHub Pages for free hosting.

## 🚀 Quick Setup (5 Minutes)

### Step 1: Push Your Code to GitHub

If you haven't already:

```bash
git add .
git commit -m "Setup GitHub Pages deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### Step 2: Enable GitHub Pages

1. Go to your GitHub repository
2. Click **Settings** (top menu)
3. Scroll down to **Pages** (left sidebar)
4. Under **Source**, select:
   - **Branch**: `gh-pages` (or `main` if you prefer)
   - **Folder**: `/ (root)` or `/frontend/dist`
5. Click **Save**

### Step 3: Enable GitHub Actions

1. In the same repository, go to **Settings**
2. Click **Actions** → **General**
3. Under **Workflow permissions**, select:
   - ✅ **Read and write permissions**
   - ✅ **Allow GitHub Actions to create and approve pull requests**
4. Click **Save**

### Step 4: Deploy the Backend and Set the API URL

GitHub Pages hosts only the static frontend. Deploy the backend and connect it to a persistent PostgreSQL database before deploying the site. Add the backend API URL:

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Name: `VITE_API_URL`
4. Value: Your backend URL ending in `/api` (e.g., `https://your-backend.example.com/api`)
5. Click **Add secret**

### Step 5: Trigger Deployment

The workflow will automatically run when you push to `main`. To trigger manually:

1. Go to **Actions** tab
2. Select **Deploy to GitHub Pages** workflow
3. Click **Run workflow**
4. Select branch: `main`
5. Click **Run workflow**

### Step 6: Access Your Site

After deployment completes (2-3 minutes), your site will be available at:

```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

## 📋 What Gets Deployed

- ✅ Frontend React application (built and optimized)
- ✅ All static assets (CSS, JS, images)
- ✅ Automatic deployment on every push to `main`

## ⚙️ Configuration

### Base Path

The app is configured to work with GitHub Pages subdirectory structure. The base path is automatically set to `/YOUR_REPO_NAME/`.

If you want to use a custom domain or root path, update `frontend/vite.config.js`:

```javascript
export default defineConfig({
  base: '/', // For custom domain
  // or
  base: '/your-repo-name/', // For GitHub Pages
  // ...
})
```

### API URL

The GitHub Pages workflow requires the `VITE_API_URL` secret. For local development, the Vite proxy sends `/api` requests to `http://localhost:5000`.

## 🔧 Manual Deployment

If you prefer to deploy manually:

```bash
cd frontend
npm install
npm run build

# The dist/ folder contains your built site
# Upload dist/ contents to GitHub Pages
```

## 🐛 Troubleshooting

### Site shows 404 or blank page

1. Check that the base path in `vite.config.js` matches your repository name
2. Verify the build completed successfully in Actions tab
3. Clear browser cache and try again

### API calls fail

1. Ensure `VITE_API_URL` secret is set correctly
2. Check that your backend allows CORS from your GitHub Pages domain
3. Verify backend is running and accessible

### Build fails

1. Check Actions tab for error messages
2. Verify all dependencies are in `package.json`
3. Ensure Node.js version is compatible (18+)

### Assets not loading

1. Verify base path is correct
2. Check that assets are in the `dist/assets/` folder
3. Ensure relative paths are used (not absolute)

## 🔄 Updating Your Site

Every time you push to the `main` branch, GitHub Actions will:
1. Build your frontend
2. Deploy to GitHub Pages
3. Make it live in 2-3 minutes

## 📝 Notes

- **Free**: GitHub Pages is completely free
- **HTTPS**: Automatically enabled
- **Custom Domain**: Supported (see GitHub Pages settings)
- **Bandwidth**: 100 GB/month (usually more than enough)
- **Storage**: 1 GB (plenty for static sites)

## 🎯 Next Steps

1. **Deploy Backend**: Use Railway, Render, or similar service
2. **Set API URL**: Add `VITE_API_URL` secret in GitHub
3. **Custom Domain**: Configure in GitHub Pages settings (optional)
4. **Monitor**: Check Actions tab for deployment status

## 📚 Related Documentation

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- See `DEPLOYMENT.md` for backend deployment options

## ✅ Checklist

- [ ] Code pushed to GitHub
- [ ] GitHub Pages enabled
- [ ] GitHub Actions permissions set
- [ ] Environment variables configured (if needed)
- [ ] Deployment workflow completed
- [ ] Site accessible at GitHub Pages URL
- [ ] Backend deployed and connected

---

**Your site will be live at:** `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

