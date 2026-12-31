/**
 * Since we don't have Node.js image processing libraries installed,
 * we'll copy the full showcase image and provide instructions for manual splitting.
 * 
 * To properly split the image:
 * 1. Open "Four-Project Web App Showcase.png" in an image editor
 * 2. Crop each quadrant (top-left, top-right, bottom-left, bottom-right)
 * 3. Save as: golocal.png, airbnb-clone.png, ai-codebase-navigator.png, dentist-booking.png
 * 4. Drop them into public/images/
 */

import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const SOURCE = "C:\\Users\\wwwga\\Downloads\\Four-Project Web App Showcase.png";
const DEST = resolve(process.cwd(), "public/images/showcase-full.png");

if (existsSync(SOURCE)) {
  copyFileSync(SOURCE, DEST);
  console.log("✓ Copied showcase image to public/images/showcase-full.png");
  console.log("\n📸 To use individual project screenshots:");
  console.log("1. Open the showcase image in an image editor (Paint, Photoshop, etc.)");
  console.log("2. Crop each project screenshot:");
  console.log("   - Top-left → golocal.png");
  console.log("   - Top-right → airbnb-clone.png");
  console.log("   - Bottom-left → ai-codebase-navigator.png");
  console.log("   - Bottom-right → dentist-booking.png");
  console.log("3. Save them in public/images/");
  console.log("4. Refresh your browser!");
} else {
  console.log("❌ Source image not found at:", SOURCE);
}
