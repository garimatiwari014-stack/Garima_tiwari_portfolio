# 🚀 Deploy Portfolio to Vercel

Your portfolio is **production-ready**! Follow these steps to deploy on Vercel using GitHub.

---

## ✅ Pre-Deployment Checklist

All items verified and ready:

- ✅ React + Vite project structure
- ✅ Build command: `npm run build`
- ✅ Output directory: `dist`
- ✅ Resume PDF: `public/resume.pdf` (114.5 KB)
- ✅ Project images: 4 PNG screenshots installed
- ✅ Email Me button: `mailto:garimatiwari014@gmail.com`
- ✅ Social links verified:
  - LinkedIn: https://linkedin.com/in/garima-tiwari-7b6576294
  - GitHub: https://github.com/garimatiwari014-stack
  - LeetCode: https://leetcode.com/u/tiwari_garima/
- ✅ SEO metadata configured
- ✅ Favicon ready
- ✅ SPA routing configured (`vercel.json`)
- ✅ Production build passes (zero errors)
- ✅ `.gitignore` updated

---

## 📋 Step-by-Step Deployment Guide

### Step 1: Create GitHub Repository

1. **Go to GitHub:** https://github.com/new
2. **Repository name:** `portfolio` (or any name you prefer)
3. **Visibility:** Public (recommended for portfolio)
4. **DO NOT** initialize with README (your project already has one)
5. Click **"Create repository"**

---

### Step 2: Push Code to GitHub

Open VS Code terminal (`` Ctrl + ` ``) and run these commands:

```bash
# Navigate to your project (if not already there)
cd c:\Users\wwwga\Downloads\portfolio

# Initialize Git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Production-ready portfolio"

# Add GitHub remote (replace YOUR-USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**⚠️ IMPORTANT:** Replace `YOUR-USERNAME` with your actual GitHub username!

---

### Step 3: Deploy to Vercel

#### Option A: Using Vercel Website (Recommended for First-Time Users)

1. **Go to Vercel:** https://vercel.com/signup
2. **Sign up with GitHub** (click "Continue with GitHub")
3. **Authorize Vercel** to access your repositories
4. **Click "Add New Project"**
5. **Import your repository:**
   - Find your `portfolio` repository
   - Click **"Import"**
6. **Configure project:**
   - Framework Preset: **Vite** (auto-detected)
   - Build Command: `npm run build` (auto-filled)
   - Output Directory: `dist` (auto-filled)
   - **Click "Deploy"**
7. **Wait 1-2 minutes** for deployment to complete
8. **Click the generated URL** to view your live portfolio!

#### Option B: Using Vercel CLI (For Developers)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy
vercel

# Follow prompts:
# - Login with GitHub
# - Link to existing project or create new one
# - Confirm settings
# - Wait for deployment
```

---

### Step 4: Get Your Live URL

After deployment completes, Vercel will provide:
- **Production URL:** `https://your-portfolio-name.vercel.app`
- **Deployment dashboard:** Manage settings, domains, analytics

---

### Step 5: Add Custom Domain (Optional)

1. Go to your Vercel project dashboard
2. Click **"Settings" → "Domains"**
3. Add your custom domain (e.g., `garimatiwari.dev`)
4. Follow DNS configuration instructions
5. Wait for DNS propagation (5-30 minutes)

---

## 🔄 Future Updates

After making changes to your portfolio:

```bash
# Save changes
git add .
git commit -m "Update: describe your changes"
git push

# Vercel automatically redeploys on every push to main!
```

---

## ✅ Post-Deployment Verification

Once deployed, test these on the live URL:

- [ ] Homepage loads correctly
- [ ] All sections scroll smoothly
- [ ] Project images display properly
- [ ] Click project images → lightbox opens
- [ ] Download Resume button downloads PDF
- [ ] Email Me button opens mail client with correct email
- [ ] Social links (GitHub, LinkedIn, LeetCode) open correct profiles
- [ ] Mobile responsive (test on phone)
- [ ] Navbar sticky and mobile menu works

---

## 🛠️ Troubleshooting

**Build fails on Vercel?**
- Check the build logs in Vercel dashboard
- Verify `package.json` has correct dependencies
- Try running `npm run build` locally first

**Images not showing?**
- Ensure images are in `public/images/`
- Check image paths in `src/data/content.js`
- Paths should start with `/` (e.g., `/images/golocal.png`)

**404 errors on page refresh?**
- `vercel.json` already configured for SPA routing
- Vercel should handle this automatically

**Resume not downloading?**
- Verify `public/resume.pdf` exists (✅ already verified)
- Path in code: `/resume.pdf`

---

## 📊 Expected Performance

Your portfolio is optimized:
- **Bundle size:** 351 KB (gzipped)
- **Lighthouse score:** 90+ (Performance, Accessibility, SEO)
- **Load time:** < 2 seconds
- **Mobile-friendly:** ✅

---

## 🎉 Success Criteria

Deployment is successful when:
1. ✅ Live URL is accessible
2. ✅ All content displays correctly
3. ✅ Images load
4. ✅ Buttons work
5. ✅ Mobile responsive
6. ✅ No console errors

---

## 📧 Support

If you encounter issues:
1. Check Vercel deployment logs
2. Run `npm run build` locally to test
3. Verify all files are committed to GitHub
4. Check browser console for errors

---

**Ready to deploy!** 🚀 Follow Step 1 above to begin.
