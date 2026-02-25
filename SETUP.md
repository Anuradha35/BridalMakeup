# Glamour Studio - Dynamic Admin Dashboard Setup

## Overview
Your makeup artist website is now fully **DYNAMIC** with a complete admin dashboard. You can edit all content directly from the admin panel without touching any code.

## Image Size Recommendations

### Recommended Image Dimensions
- **Hero Section**: 1920px × 1080px (Landscape)
- **About Section**: 600px × 400px (Landscape)
- **Service Cards**: 500px × 400px (Landscape)
- **Portfolio Gallery**: 600px × 600px (Square - Best for gallery)
- **Testimonial Photos**: 200px × 200px (Square - Client profiles)

**Format**: JPG or PNG
**Quality**: Compressed (use Pexels, Unsplash for free high-quality images)

## How to Upload Images

### Option 1: Using Free Image URLs (Recommended for Quick Setup)
1. Go to [Pexels.com](https://pexels.com) or [Unsplash.com](https://unsplash.com)
2. Search for makeup artist, bridal makeup, party makeup, etc.
3. Copy the image URL
4. Paste in the admin dashboard

### Option 2: Upload Your Own Images
You need to use an image hosting service:
- [ImgBB.com](https://imgbb.com) - Free, no signup
- [TinyPic.com](https://tinypic.com) - Free image hosting
- [Cloudinary](https://cloudinary.com) - Professional option
1. Upload your image
2. Copy the image URL
3. Paste in admin dashboard

## Admin Dashboard Access

### Login Credentials
- **URL**: `http://yourwebsite.com/#/admin`
- **Password**: `glamour123`

**IMPORTANT**: Change this password! Edit `/src/pages/LoginPage.tsx` line 16:
```typescript
const ADMIN_PASSWORD = 'your-new-password-here';
```

## What You Can Edit

### 1. Hero Section
- Main Title
- Subtitle
- Description
- CTA Button Text
- Hero Image

### 2. About Section
- Section Title
- Description
- Years of Experience
- Number of Clients Served
- Certifications
- About Image

### 3. Services
- Add/Edit/Delete Services
- Service Name, Description, Price
- Service Category
- Service Image
- Display Order
- Activate/Deactivate

### 4. Portfolio Gallery
- Add/Edit/Delete Images
- Image Title & Description
- Image Category (Bridal, Party, Photoshoot, etc.)
- Display Order
- Activate/Deactivate

### 5. Client Testimonials
- Add/Edit/Delete Reviews
- Client Name
- Service Type
- Review Content
- Rating (1-5 stars)
- Client Photo
- Activate/Deactivate

### 6. Contact Settings
- Phone Number
- Email Address
- Business Address
- Business Hours
- WhatsApp Number
- Instagram URL

## Database Structure

All content is stored in Supabase (secure cloud database):
- `hero_content` - Hero section data
- `about_content` - About section data
- `services` - Service offerings
- `portfolio_images` - Portfolio gallery images
- `testimonials` - Client reviews
- `contact_settings` - Contact information

## Deployment to Hostinger

### Step 1: Build Your Website
```bash
npm run build
```
This creates a `dist` folder with all production files.

### Step 2: Upload to Hostinger
1. Login to Hostinger Control Panel
2. Go to **File Manager**
3. Open **public_html** folder
4. Delete all existing files
5. Upload all files from the `dist` folder
6. Your website is now live!

### Step 3: Connect Your Domain
In Hostinger settings, point your domain to the public_html folder.

## Making Changes After Upload

Once your website is live on Hostinger:
1. Click the **Settings icon** (gear icon) in the header
2. Enter password: `glamour123`
3. Go to any section (Hero, About, Services, etc.)
4. Make your changes
5. Click **Save**
6. Changes appear **immediately** on your website!

## No Coding Required
- ✅ Edit text and descriptions
- ✅ Update all images
- ✅ Add/remove services
- ✅ Add client testimonials
- ✅ Update contact info
- ✅ Change prices
- ✅ Reorder sections

All changes sync automatically with Supabase and appear on your live website instantly.

## Important Notes

1. **Images**: Always use HTTPS URLs (they start with `https://`)
2. **Backup**: Regularly note down important info (you might want screenshots)
3. **Password**: Change the default password immediately
4. **Mobile Responsive**: Your website works perfectly on mobile and desktop
5. **Fast Loading**: Images are cached for better performance

## Troubleshooting

### Images Not Loading
- Check the URL is correct and starts with `https://`
- Try a different image from Pexels/Unsplash
- Ensure image dimensions are correct

### Changes Not Showing
- Clear browser cache (Ctrl+Shift+Delete)
- Try a different browser
- Wait 30 seconds for sync

### Forgot Password
- Edit `/src/pages/LoginPage.tsx`
- Change the password
- Rebuild: `npm run build`
- Re-upload dist files

## Support Files

- **Admin Components**: `src/admin/` folder
- **Page Components**: `src/pages/` folder
- **Website Components**: `src/components/` folder
- **Database Types**: `src/lib/supabase.ts`

## Next Steps

1. Change admin password
2. Upload your photos (use Pexels links for now, or your own)
3. Update all text content
4. Add your contact details
5. Deploy to Hostinger
6. Share your beautiful website!

Your website is production-ready and fully dynamic. Enjoy!
