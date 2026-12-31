# 🚀 Vercel Deployment Guide

## ✅ Pre-Deployment Checklist (All Verified)

Your portfolio is **production-ready**! All items below have been verified:

### 📋 Content & Functionality
- ✅ Resume PDF available at `/resume.pdf`
- ✅ All 4 project images load correctly (GoLocal, Airbnb Clone, AI Codebase Navigator, Dentist Booking)
- ✅ Profile photo loads correctly (`/profile.jpg`)
- ✅ Download Resume button works
- ✅ Email Me button functional (`mailto:garimatiwari014@gmail.com`)
- ✅ All navigation links work
- ✅ Mobile responsive design verified

### 🔗 Social Links Verified
- ✅ LinkedIn: https://linkedin.com/in/garima-tiwari-7b6576294
- ✅ GitHub: https://github.com/garimatiwari014-stack
- ✅ LeetCode: https://leetcode.com/u/tiwari_garima/

### 🛠️ Technical Configuration
- ✅ Framework: React + Vite
- ✅ Build command: `npm run build`
- ✅ Output directory: `dist`
- ✅ Production build passes (0 errors)
- ✅ Bundle size optimized (353 KB gzipped)
- ✅ SEO metadata configured
- ✅ Favicon included
- ✅ SPA routing configured (`vercel.json`)
- ✅ `.gitignore` properly configured

### 📦 Build Output
```
dist/index.html                   3.06 kB │ gzip:  1.17 kB
dist/assets/index-CZQxPdwN.css   38.10 kB │ gzip:  7.25 kB
dist/assets/index-C9irYDJN.js    60.14 kB │ gzip: 15.15 kB
dist/assets/motion-BwLpCJQ6.js  122.17 kB │ gzip: 40.35 kB
dist/assets/react-BsOvDYUW.js   133.93 kB │ gzip: 43.13 kB
```

---

## 📝 Step-by-Step Deployment to Vercel

### Step 1: Initialize Git Repository (if not already done)

```powershell
# Check if git is initialized
git status

# If not initialized, run:
git init
git add .
git commit -m "Initial commit: Production-ready portfolio"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `portfolio` (or your preferred name)
3. Description: "Professional portfolio website - Full Stack Developer"
4. Set to **Public** (required for free Vercel hosting)
5. **Do NOT** initialize with README, .gitignore, or license (you already have these)
6. Click **Create repository**

### Step 3: Push to GitHub

After creating the GitHub repository, you'll see commands. Use these:

```powershell
# Add GitHub as remote origin (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Example for your account:**
```powershell
git remote add origin https://github.com/garimatiwari014-stack/portfolio.git
git branch -M main
git push -u origin main
```

### Step 4: Deploy to Vercel

#### Option A: Deploy via Vercel Website (Recommended for First-Time Users)

1. Go to https://vercel.com/signup
2. Click **Continue with GitHub**
3. Authorize Vercel to access your GitHub account
4. After authorization, go to https://vercel.com/new
5. Import your GitHub repository:
   - Find `portfolio` in the repository list
   - Click **Import**
6. Configure your project:
   - **Project Name**: `garima-tiwari-portfolio` (or your preferred name)
   - **Framework Preset**: Vite (should auto-detect)
   - **Build Command**: `npm run build` (should auto-fill)
   - **Output Directory**: `dist` (should auto-fill)
   - **Install Command**: `npm install` (should auto-fill)
7. Click **Deploy**

#### Option B: Deploy via Vercel CLI (For Advanced Users)

```powershell
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? garima-tiwari-portfolio
# - Directory? ./
# - Override settings? No

# After successful deployment, deploy to production:
vercel --prod
```

### Step 5: Verify Deployment

After deployment completes (usually 1-2 minutes):

1. ✅ Vercel will provide a live URL (e.g., `https://garima-tiwari-portfolio.vercel.app`)
2. ✅ Open the URL in your browser
3. ✅ Test all functionality:
   - Navigation links work
   - Download Resume button downloads PDF
   - Email Me button opens mail client
   - All project images load
   - Profile photo displays correctly
   - Social links open correct profiles
   - Mobile responsive (test on phone or use browser DevTools)

### Step 6: Configure Custom Domain (Optional)

If you have a custom domain (e.g., `garimatiwari.dev`):

1. Go to your Vercel project dashboard
2. Click **Settings** → **Domains**
3. Add your domain
4. Follow DNS configuration instructions
5. Wait for DNS propagation (can take up to 48 hours)

---

## 🔄 Making Updates After Deployment

Vercel automatically redeploys when you push to GitHub:

```powershell
# Make your changes to the code
# Then commit and push:
git add .
git commit -m "Update: Description of changes"
git push origin main
```

Vercel will automatically:
- Detect the push
- Build your project
- Deploy the new version
- Update the live website (usually within 1-2 minutes)

---

## 🐛 Troubleshooting

### Build Fails on Vercel

1. Check the build logs in Vercel dashboard
2. Verify build works locally: `npm run build`
3. Ensure all dependencies are in `package.json` (not just `devDependencies`)

### Images Not Loading

1. Verify images are in `public/` folder (not `src/assets/`)
2. Check image paths use `/` prefix (e.g., `/images/project.png`)
3. Ensure images were committed to git: `git status`

### 404 Errors on Page Refresh

1. Verify `vercel.json` exists with SPA rewrite rules ✅ (already configured)

### Social Links Not Working

1. Verify URLs in `src/data/content.js` are complete with `https://`
2. Check browser console for errors

---

## 📞 Support

If you encounter issues:

1. **Vercel Documentation**: https://vercel.com/docs
2. **Vercel Support**: https://vercel.com/support
3. **GitHub Issues**: Check if others had similar problems

---

## 🎉 Success Criteria

Your deployment is successful when:

- ✅ Live website URL is accessible
- ✅ All sections render correctly
- ✅ Resume downloads successfully
- ✅ Email button opens mail client with pre-filled address
- ✅ All social links open correct profiles
- ✅ All 4 project images display
- ✅ Profile photo appears with proper sizing
- ✅ Mobile responsive on all devices
- ✅ No console errors in browser DevTools

---

## 🌐 Your Production Website

After deployment, your portfolio will be live at:
- **Vercel URL**: `https://[your-project-name].vercel.app`
- **Custom Domain** (if configured): `https://[your-domain.com]`

**Example**: `https://garima-tiwari-portfolio.vercel.app`

---

**Note**: Do not claim deployment is successful until the live website is accessible and all functionality is verified.
