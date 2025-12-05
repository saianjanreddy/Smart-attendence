# Quick Deployment Guide

## 🚀 Deploy to GitHub in 3 Steps

### Step 1: Create GitHub Repository

1. Go to https://github.com and sign in
2. Click the **"+"** icon → **"New repository"**
3. Name it: `smart-attendance-system`
4. **Don't** check any boxes (README, .gitignore, license)
5. Click **"Create repository"**

### Step 2: Push Your Code

**Option A: Use the deployment script (Windows)**
```bash
deploy.bat
```

**Option B: Manual commands**
```bash
git add .
git commit -m "Initial commit: Smart Attendance System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/smart-attendance-system.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 3: Deploy to Public Hosting

#### Backend (Choose one):

**Railway (Recommended - Free)**
1. Go to https://railway.app → Sign up
2. New Project → Deploy from GitHub
3. Select your repo
4. Add environment variables:
   - `JWT_SECRET=your-random-secret-key`
   - `JWT_EXPIRE=24h`
   - `NODE_ENV=production`
5. Copy your backend URL (e.g., `https://smart-attendance.railway.app`)

**Render (Alternative)**
1. Go to https://render.com → Sign up
2. New Web Service → Connect GitHub
3. Root Directory: `backend`
4. Build: `npm install`
5. Start: `npm start`
6. Add same environment variables
7. Copy your backend URL

#### Frontend (Choose one):

**Vercel (Recommended - Free)**
1. Go to https://vercel.com → Sign up
2. Add New Project → Import GitHub repo
3. Framework: Vite
4. Root Directory: `frontend`
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Add Environment Variable:
   - Key: `VITE_API_URL`
   - Value: Your backend URL + `/api` (e.g., `https://smart-attendance.railway.app/api`)
8. Deploy!

**Netlify (Alternative)**
1. Go to https://netlify.com → Sign up
2. Add new site → Import from Git
3. Base directory: `frontend`
4. Build command: `npm run build`
5. Publish directory: `frontend/dist`
6. Add environment variable: `VITE_API_URL` = your backend URL + `/api`
7. Deploy!

## ✅ Test Your Deployment

1. Visit your frontend URL
2. Login with:
   - **Teacher**: `NARASHIMA@cbit.edu.in` / `NARASHIMA`
   - **Student**: `242P1A0501@cbit.edu.in` / `242P1A0501`

## 📝 Important Notes

- **Backend URL**: Make sure to add `/api` at the end when setting `VITE_API_URL`
- **CORS**: Backend already allows all origins (configured in `server.js`)
- **Environment Variables**: Never commit `.env` files (already in `.gitignore`)

## 🆘 Troubleshooting

**Frontend can't connect to backend?**
- Check `VITE_API_URL` includes `/api` at the end
- Verify backend is running (check Railway/Render logs)
- Check browser console for errors

**Build fails?**
- Ensure all dependencies are in `package.json`
- Check Node.js version compatibility

## 📚 Full Documentation

See `DEPLOYMENT.md` for detailed instructions and advanced configuration.

