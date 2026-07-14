# VELN — Clothing Brand Template
**Delivered by Cunning Tech Group**
Template files: `index.html`, `style.css`, and `main.js`

---

## Overview

This is a lightweight HTML/CSS/JS template designed for a luxury or boutique clothing brand. The structure lives in `index.html`, the styling lives in `style.css`, and the small interactions live in `main.js`. No frameworks, build tools, or installs are required. Open `index.html` in a browser and it works.

The template includes:
- Fixed navigation bar with scroll-aware color switching
- Full-screen split hero section with animated text
- Scrolling announcement ticker
- Featured products grid (4 cards)
- Editorial brand story banner
- Category mosaic grid
- Stats row
- Customer testimonials
- Email signup section
- Multi-column footer

---

## How to Edit — Start Here

Open `index.html`, `style.css`, or `main.js` in any text editor. **VS Code** is recommended (free at code.visualstudio.com). Use **Ctrl+F** (Windows) or **Cmd+F** (Mac) to search for the exact text you want to replace.

---

## 1. Brand Name

Search for `VELN` and replace every instance with your brand name. It appears in:
- The `<title>` tag at the top (browser tab name)
- The navbar logo
- The footer brand name
- The footer tagline quote

---

## 2. Colors

All colors are defined as variables at the very top of `style.css`. Change the hex values there and every element using that color updates automatically.

```css
:root {
  --cream:      #F5F0E8;   /* Main background */
  --sand:       #DDD4C0;   /* Secondary background / accents */
  --charcoal:   #1A1814;   /* Primary dark color (text, hero bg) */
  --warm-mid:   #8C7B65;   /* Muted brown-gold used for eyebrows */
  --accent:     #C4503A;   /* Terracotta red — buttons, hovers, tags */
  --light-text: #6B5E4E;   /* Body text, descriptions */
}
```

**To change the accent/button color:** update `--accent`.
**To change the hero background:** update `--charcoal`.
**To change the page background:** update `--cream`.

---

## 3. Fonts

Three Google Fonts are loaded near the top of `index.html`:
- **Cormorant Garamond** — used for all large display headings and serif italic text
- **Syncopate** — used for all-caps labels, the logo, and section eyebrows
- **Jost** — used for body text, descriptions, and buttons

To swap fonts, replace the Google Fonts URL in the `<link>` tag near the top of the file, then update the `font-family` references in the CSS.

---

## 4. Navigation Links

Find this block (search for `nav-links`):

```html
<ul class="nav-links">
  <li><a href="#">New In</a></li>
  <li><a href="#">Women</a></li>
  <li><a href="#">Men</a></li>
  <li><a href="#">Collections</a></li>
  <li><a href="#">Story</a></li>
</ul>
```

Replace the link text and update `href="#"` to point to real pages or anchor IDs.

---

## 5. Hero Section

Search for `hero-title` and `hero-desc` to find:

```html
<h1 class="hero-title">Dressed<br>in <em>Still</em><br>Water</h1>
<p class="hero-desc">Garments shaped by restraint...</p>
```

- Replace the headline with your brand's hero copy. The `<em>` tag makes that word italic — keep or remove it.
- Replace the paragraph with your own tagline or brand description.
- The two CTA buttons just below say **"Explore Collection"** and **"Look Book"** — update the text and `href` values.
- The season label **"SS 2026 Collection"** is in a `<p class="hero-eyebrow">` tag just above the title.

---

## 6. Announcement Ticker

The scrolling strip says things like *"Free shipping on orders over $200"*. Search for `ticker-item` to find all entries. Each one looks like:

```html
<span class="ticker-item"><span class="ticker-dot"></span>Your message here</span>
```

**Important:** The ticker items are duplicated (listed twice) so the scroll loops seamlessly. When you edit the messages, update **both sets** — the first half and the second half of the ticker track.

---

## 7. Products

Each product card follows this pattern. Search for `product-card` to find them:

```html
<h3 class="product-name">Linen Drift Coat</h3>
<div class="product-meta">
  <span class="product-material">Linen · Sand</span>
  <span class="product-price">$485</span>
</div>
```

Update the product name, material/color description, and price for each of the 4 cards. The small tag labels (**"New"**, **"Best Seller"**) are in `<div class="product-tag">` elements — update or remove them as needed.

**To add a product photo:** replace the `<div class="product-img-fill prod-bg-1">` div with an `<img>` tag inside `.product-image`. Example:
```html
<div class="product-image">
  <img src="your-photo.jpg" alt="Product name" style="width:100%;height:100%;object-fit:cover;">
  ...
</div>
```

---

## 8. Editorial Banner

Search for `editorial-title` to find:

```html
<h2 class="editorial-title">Clothes that <em>outlive</em> the season</h2>
<p class="editorial-body">We believe in fewer, better things...</p>
```

Replace both with your brand story copy. The button text **"Our Philosophy"** is in a `<a class="btn-primary">` tag just below.

---

## 9. Category Grid

Search for `cat-name` to find the five category labels:

```html
<h3 class="cat-name">Outerwear</h3>
<p class="cat-count">24 Pieces</p>
```

Update the category names and piece counts to match your actual inventory.

---

## 10. Stats Row

Search for `stat-number` to find the four stats:

```html
<div class="stat-number">12<span>+</span></div>
<p class="stat-label">Years Crafting</p>
```

Replace the numbers and labels with your real business stats.

---

## 11. Testimonials

Search for `review-text` and `review-author` to find the three quotes:

```html
<p class="review-text">The Shelter Jacket has become the piece...</p>
<p class="review-author">— Maya T., London</p>
```

Replace with real customer reviews. You can add or remove cards by duplicating or deleting a full `<div class="review-card">` block.

---

## 12. Email Signup Section

Search for `email-title` to find:

```html
<h2 class="email-title">Join the inner circle</h2>
<p class="email-sub">Early access to new collections...</p>
```

Update the headline and subtext. To make the form functional, the `<input type="email">` and `<button>` need to be connected to an email service (Mailchimp, Klaviyo, etc.) — this is handled outside the template.

---

## 13. Footer

**Brand name and tagline** — search for `footer-brand-name`:
```html
<div class="footer-brand-name">VELN</div>
<p class="footer-tagline">"Clothes that outlive the season."</p>
```

**Footer columns** — search for `footer-col-title` to find the four column headings (Shop, Company, Help) and their link lists. Update all `<a href="#">` links to point to real pages.

**Copyright line** — search for `footer-copy`:
```html
<p class="footer-copy">© 2026 VELN. All rights reserved.</p>
```
Update the year and brand name.

---

## 14. Adding Real Photos

The template uses CSS gradient placeholders everywhere a photo would go. To replace any placeholder with a real image:

1. Upload your image to the same folder as the HTML file (or a subfolder like `/images/`).
2. Find the placeholder element (e.g. `<div class="hero-image-placeholder">` or `<div class="product-img-fill">`).
3. Either add a `background-image` style to the existing div, or replace it with an `<img>` tag.

**Quick method — background image on a div:**
```html
<div class="hero-image-placeholder" style="background-image: url('your-photo.jpg'); background-size: cover; background-position: center;">
```

---

## 15. Page Title (Browser Tab)

At the very top of the file:
```html
<title>VELN — New Season</title>
```
Update this to your brand name and current season/campaign.

---

## Tips

- **Never edit the CSS variables directly on individual elements** — always change the `:root` variables at the top for color changes.
- **The scroll animations** (fade-up on scroll) are automatic — any element with class `reveal` will animate in when it enters the viewport. Add this class to new sections you create.
- **The custom cursor** (small dot + ring) is desktop-only and purely cosmetic. To remove it, delete the two `<div>` elements with classes `cursor` and `cursor-ring`, and remove the cursor JavaScript block at the bottom.
- **Test in a browser** after every set of changes by opening the file with File → Open in Chrome, Firefox, or Safari.

---

*Template designed and delivered by **Cunning Tech Group**. For questions or custom modifications, contact Robert Cunningham Jr.*