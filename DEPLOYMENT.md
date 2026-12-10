# Deployment Guide

This guide will help you deploy the Smart Attendance System to GitHub and make it publicly accessible.

## Prerequisites

- GitHub account
- Node.js installed locally
- Git installed

## Step 1: Initialize Git Repository

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Smart Attendance System"
```

## Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right, then "New repository"
3. Name it: `smart-attendance-system` (or your preferred name)
4. **Do NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

## Step 3: Push to GitHub

```bash
# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/smart-attendance-system.git

# Rename main branch if needed
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 4: Deploy Backend

### Option A: Railway (Recommended - Free tier available)

1. Go to [Railway](https://railway.app) and sign up/login
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose your repository
5. Railway will auto-detect the backend folder
6. Add environment variables:
   - `PORT=5000` (or let Railway assign)
   - `JWT_SECRET` (generate a unique random string)
   - `JWT_EXPIRE=24h`
   - `NODE_ENV=production`
   - `DATABASE_URL` (the PostgreSQL connection string from your database provider)
7. Click "Deploy"
8. Once deployed, copy your backend URL (e.g., `https://smart-attendance-backend.railway.app`)

### Option B: Render

1. Go to [Render](https://render.com) and sign up/login
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: smart-attendance-backend
   - **Root Directory**: backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables:
   - `JWT_SECRET` (generate a unique random string)
   - `NODE_ENV=production`
   - `DATABASE_URL` (the PostgreSQL connection string from your database provider)
6. Click "Create Web Service"
7. Copy your backend URL

For a Render deployment with managed PostgreSQL, this repository includes `render.yaml`. In Render, choose **New → Blueprint**, select this repository, and review the free-tier service/database before applying. The backend creates its schema at startup. The free tier may sleep or have database retention limits; do not use it for important attendance records.

## Step 5: Deploy Frontend

### Option A: Vercel (Recommended - Free tier)

1. Go to [Vercel](https://vercel.com) and sign up/login
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: frontend
   - **Build Command**: `npm run build`
   - **Output Directory**: dist
5. Add environment variable:
   - **Name**: `VITE_API_URL`
   - **Value**: Your backend URL from Step 4 (e.g., `https://smart-attendance-backend.railway.app/api`)
6. Click "Deploy"
7. Your site will be live at `https://your-project.vercel.app`

### Option B: Netlify

1. Go to [Netlify](https://netlify.com) and sign up/login
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repository
4. Configure:
   - **Base directory**: frontend
   - **Build command**: `npm run build`
   - **Publish directory**: frontend/dist
5. Add environment variable:
   - **Key**: `VITE_API_URL`
   - **Value**: Your backend URL from Step 4
6. Click "Deploy site"
7. Your site will be live at `https://your-project.netlify.app`

### Option C: GitHub Pages (Static hosting)

1. Update `frontend/vite.config.js` to add base path:
```javascript
export default defineConfig({
  base: '/smart-attendance-system/', // Your repo name
  // ... rest of config
})
```

2. Build the frontend:
```bash
cd frontend
npm run build
```

3. In GitHub repository:
   - Go to Settings → Pages
   - Source: Deploy from a branch
   - Branch: main, folder: frontend/dist
   - Click Save

4. Your site will be at `https://YOUR_USERNAME.github.io/smart-attendance-system`

## Step 6: Update Frontend API URL

After deploying the backend, update the frontend environment variable:

1. Copy the Render backend URL, then add `/api` (for example, `https://smart-attendance-api.onrender.com/api`).
2. In GitHub, go to **Settings → Secrets and variables → Actions** and create the `VITE_API_URL` secret with that URL.
3. Trigger **Deploy to GitHub Pages** from the default branch. The workflow fails clearly if the secret is missing.

To load the documented sample accounts into the database, run `npm run seed` once from the backend service shell. Seeding is idempotent and will not truncate existing data.

## Step 7: Update CORS in Backend

Make sure your backend allows requests from your frontend domain:

In `backend/server.js`, update CORS:
```javascript
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://your-frontend.vercel.app',
    'https://your-frontend.netlify.app'
  ],
  credentials: true,
  // ... rest of config
}));
```

Or for development, you can use:
```javascript
app.use(cors({
  origin: '*', // Allow all origins (for development)
  credentials: true,
  // ... rest of config
}));
```

## Step 8: Test Your Deployment

1. Visit your frontend URL
2. Try logging in with test credentials:
   - Teacher: `NARASHIMA@cbit.edu.in` / `NARASHIMA`
   - Student: `242P1A0501@cbit.edu.in` / `242P1A0501`
3. Verify all features work correctly

## Troubleshooting

### Backend not connecting
- Check that backend URL is correct in frontend environment variables
- Verify CORS settings allow your frontend domain
- Check backend logs in Railway/Render dashboard

### Frontend build fails
- Ensure all dependencies are in package.json
- Check that build command is correct
- Verify Node.js version compatibility

### API requests fail
- Check browser console for CORS errors
- Verify backend is running and accessible
- Ensure environment variables are set correctly

## Continuous Deployment

Both Vercel and Netlify automatically deploy when you push to GitHub:
- Push to `main` branch → Auto-deploy
- Create a pull request → Preview deployment

## Custom Domain (Optional)

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

### Netlify
1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS as instructed

## Security Notes

- Never commit `.env` files to GitHub
- Use strong JWT_SECRET in production
- Enable HTTPS (automatic with Vercel/Netlify)
- Consider adding rate limiting for production
- Review and update CORS settings for production

## Support

If you encounter issues:
1. Check deployment logs in your hosting platform
2. Verify environment variables are set correctly
3. Test backend API directly using Postman/curl
4. Check browser console for frontend errors

