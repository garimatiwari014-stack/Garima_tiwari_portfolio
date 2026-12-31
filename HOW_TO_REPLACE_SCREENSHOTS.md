# How to Replace Project Screenshots

Your portfolio is now configured to display **real project screenshots** in the Projects section.

## 📸 Current Status

The portfolio currently uses **clean SVG placeholders** that are clearly marked as "PLACEHOLDER" and styled to avoid confusion with real screenshots.

## 🔄 How to Add Your Real Screenshots

### Method 1: Drop and Replace (Recommended)

1. **Take or export screenshots** of your projects
2. **Optimize them** (recommended: 1200×800px, under 500KB)
3. **Drop them into** `public/images/` with these exact names:
   - `golocal.png`
   - `airbnb-clone.png`
   - `ai-codebase-navigator.png`
   - `dentist-booking.png`
4. **Refresh your browser** — the images update automatically!

### Method 2: Custom Filenames

If you prefer different filenames:

1. Drop your images into `public/images/`
2. Open `src/data/content.js`
3. Update the `image` path for each project:
   ```js
   {
     id: "golocal",
     name: "GoLocal: Voice-Enabled Ride Booking Platform",
     // ... other fields
     image: "/images/my-custom-filename.png", // ← change this
   }
   ```

## 📐 Image Specifications

**Recommended dimensions:**
- **Aspect ratio:** 3:2 (e.g., 1200×800px, 1800×1200px)
- **Format:** PNG (best quality) or JPG (smaller size)
- **File size:** Under 500KB each (optimize with [TinyPNG](https://tinypng.com/) or similar)

**How to capture good screenshots:**
- Use full browser window (not just a small viewport)
- Hide browser UI (press F11 for fullscreen)
- Capture the most representative/impressive view of your app
- Use actual data (not Lorem Ipsum) if possible
- Consider adding annotations or highlights for key features

## 🎨 What Happens When You Add Real Images

The portfolio automatically:
- ✅ Displays your real screenshot with rounded corners and hover zoom
- ✅ Shows a "View Full Size" button on hover
- ✅ Opens a beautiful lightbox modal when clicked
- ✅ Falls back to the SVG placeholder if the PNG doesn't exist yet

## 🔍 Features of the Upgraded Projects Section

**Image cards:**
- Large, prominent screenshots (3:2 aspect ratio)
- Smooth zoom effect on hover
- "View Full Size" overlay appears on hover
- Click to open full-screen lightbox

**Lightbox modal:**
- Full-screen preview with dark backdrop
- Close with X button, clicking outside, or pressing Escape
- Shows project name, description, tech stack, and links
- Fully keyboard accessible

**Link handling:**
- Empty `githubUrl` or `liveUrl` = disabled button with tooltip
- Real URL = clickable button that opens in new tab

## 📝 Example: Adding a Screenshot

```bash
# 1. Take a screenshot of your GoLocal project
# 2. Save it as golocal.png
# 3. Copy to portfolio
cp ~/Desktop/golocal.png public/images/golocal.png

# That's it! Refresh the browser and the image appears.
```

## 🚀 Tips for Best Results

1. **Use consistent styling** — if one project has a dark theme, try to keep others consistent
2. **Show your best work** — capture the most polished, feature-rich view
3. **Optimize file size** — large images slow down your portfolio
4. **Test mobile view** — make sure images look good on small screens
5. **Update regularly** — as you improve projects, update screenshots

## 🔗 Where Images Are Used

Your project images appear in **three places**:
1. **Projects section** — main project cards with hover effect
2. **Lightbox modal** — full-screen preview when image is clicked
3. Both locations pull from the same `image` path in `src/data/content.js`

## ❓ Troubleshooting

**Image not showing?**
- Check the filename matches exactly (case-sensitive)
- Verify the file is in `public/images/`
- Look at browser console for 404 errors
- Try hard-refresh (Ctrl+Shift+R or Cmd+Shift+R)

**Image quality poor?**
- Use higher resolution source (1200×800 minimum)
- Use PNG for crisp text, JPG for photos
- Avoid screenshots from mobile emulators (use real viewport)

**Wrong aspect ratio?**
- The card enforces 3:2 ratio with `aspect-[3/2]`
- Images will be cropped to fit — plan your screenshot composition accordingly

## 📦 Files Involved

```
public/
  images/
    .gitkeep                    ← Instructions
    golocal.svg                 ← Placeholder (replace with .png)
    airbnb-clone.svg            ← Placeholder (replace with .png)
    ai-codebase-navigator.svg   ← Placeholder (replace with .png)
    dentist-booking.svg         ← Placeholder (replace with .png)

src/
  data/
    content.js                  ← Image paths defined here
  components/
    Projects.jsx                ← Main project display component
    ProjectLightbox.jsx         ← Full-screen modal component
```

---

**Ready to showcase your work!** Drop your screenshots into `public/images/` and watch your portfolio come to life. 🎉
