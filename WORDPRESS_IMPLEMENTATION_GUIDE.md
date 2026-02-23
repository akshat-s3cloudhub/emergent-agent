# WordPress Implementation Guide

## How to Use This HTML in WordPress

### Option 1: Custom HTML Block (Recommended)
1. Go to WordPress Dashboard
2. Create a New Page or Edit Existing Page
3. Use the **Custom HTML** block
4. Copy the entire content from `azure-migration-page.html`
5. Paste it into the Custom HTML block
6. Publish/Update the page

### Option 2: Page Template
1. Go to **Appearance → Theme Editor**
2. Create a new template file: `template-azure-migration.php`
3. Add this at the top:
   ```php
   <?php
   /*
   Template Name: Azure Migration Page
   */
   get_header();
   ?>
   ```
4. Paste the HTML body content (everything inside `<body>` tag)
5. Add at the bottom:
   ```php
   <?php
   get_footer();
   ?>
   ```
6. Create a new page and select "Azure Migration Page" template

### Option 3: Plugin Method
1. Install **Insert Headers and Footers** plugin
2. Or use **Code Snippets** plugin
3. Add the HTML content to your page

## Important Notes

### 1. Icons (Lucide Icons)
The page uses Lucide Icons CDN which is already included:
```html
<script src="https://unpkg.com/lucide@latest"></script>
```

If your WordPress theme blocks external scripts, you can:
- Install a plugin like "Simple Custom CSS and JS"
- Or use Font Awesome as alternative (requires code changes)

### 2. External Images
All images use permanent CDN URLs:
- Hero: Unsplash (cloud infrastructure)
- Solution: Pexels (business team)
- Final CTA: Pexels (data center)

These will load automatically. If you want to host them locally:
1. Download images from URLs in the HTML
2. Upload to WordPress Media Library
3. Replace URLs in the HTML

### 3. CTAs and Links
All CTA buttons currently link to:
```
https://cocoonitservices.com/book-a-call/
```

If you need to change this:
- Find and replace all instances of the URL
- Or update individually in WordPress editor

### 4. SEO Optimization
The HTML includes:
- ✅ Meta tags (title, description, keywords)
- ✅ Open Graph tags
- ✅ Twitter Card tags
- ✅ JSON-LD Schema markup (4 types)

**For Yoast SEO or Rank Math users:**
- The meta tags are already in the HTML
- You can optionally add them through your SEO plugin instead
- Schema markup will work alongside your SEO plugin

### 5. Mobile Responsiveness
The page is fully responsive and includes:
- Mobile-first CSS
- Responsive grids
- Touch-friendly buttons
- Optimized for all screen sizes

### 6. Performance Optimization

**Current Setup:**
- Inline CSS (no external stylesheet needed)
- Lucide Icons from CDN (lightweight)
- Optimized images from CDN

**To Further Optimize:**
1. **Compress images** if hosting locally
2. **Minify HTML** using online tools
3. **Add lazy loading** for images:
   ```html
   <img src="..." alt="..." loading="lazy">
   ```

### 7. FAQ Functionality
The FAQ accordion works with vanilla JavaScript (already included).
- Click to expand/collapse
- Only one FAQ open at a time
- Smooth transitions

**If JavaScript is disabled:**
- FAQs will still be visible
- Users can scroll to read all content
- Graceful degradation

### 8. Color Customization

**Current Color Scheme:**
- Primary Blue: `#2563eb` (Azure blue)
- Accent Gold: `#fbbf24` (CTA buttons)
- Dark: `#111827` (social proof section)

**To Match Your Brand:**
Find and replace colors in the `<style>` section:
```css
/* Primary Blue */
#2563eb → Your brand blue

/* Accent Gold */
#fbbf24 → Your accent color

/* Dark Background */
#111827 → Your dark color
```

### 9. Testing Checklist

Before publishing, test:
- ✅ All CTA buttons link correctly
- ✅ FAQ accordion expands/collapses
- ✅ Images load properly
- ✅ Mobile responsiveness (use Chrome DevTools)
- ✅ Page loads in under 3 seconds
- ✅ Schema markup validates (use Google Rich Results Test)

### 10. WordPress Compatibility

**Tested With:**
- WordPress 5.0+
- Gutenberg Editor
- Classic Editor
- Most popular themes (Astra, GeneratePress, OceanWP, etc.)

**Known Issues:**
- Some themes may add extra spacing - adjust CSS if needed
- If icons don't show, check if Lucide CDN is loading (browser console)

## Quick Start Steps

1. **Copy the HTML file content** (`azure-migration-page.html`)
2. **Go to WordPress** → Pages → Add New
3. **Switch to Custom HTML block** or Code Editor
4. **Paste the entire HTML**
5. **Preview** to ensure everything looks correct
6. **Publish** the page

## File Location

The complete HTML file is located at:
```
/app/azure-migration-page.html
```

You can download it or copy the content directly.

## Support & Customization

If you need to customize:
1. **Content changes** - Edit text directly in HTML
2. **Style changes** - Modify CSS in `<style>` section
3. **Layout changes** - Adjust HTML structure
4. **Link changes** - Update all `href` attributes

## Schema Markup Validation

After publishing, validate your schema markup:
1. Visit: https://search.google.com/test/rich-results
2. Enter your page URL
3. Verify all 4 schemas are detected:
   - Organization
   - Service
   - FAQPage (6 questions)
   - HowTo (4 steps)

## SEO Checklist

After going live:
- ✅ Submit URL to Google Search Console
- ✅ Check mobile usability
- ✅ Verify page speed (Google PageSpeed Insights)
- ✅ Test schema markup
- ✅ Check all internal/external links
- ✅ Verify meta tags in source code

---

**Status: Ready for WordPress Implementation**

The HTML file is self-contained and ready to paste directly into WordPress with no additional dependencies except the Lucide Icons CDN for the icons.
