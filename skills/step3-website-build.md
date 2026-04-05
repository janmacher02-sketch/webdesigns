# Cinematic Sites

## Step 3: Website Build

### Architecture Rules

- **One file** — all CSS in `<style>`, all JS in `<script>`
- **Assets external** — video and frames by relative path
- **No build step** — no React, Vue, npm, Tailwind
- **CDN only** — Google Fonts, GSAP + ScrollTrigger, Lucide Icons

### Required CDN

```html
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lucide@latest"></script>
```

---

### Design System Foundation

Every site uses this CSS variable structure. Map brand colors to it:
```css
:root {
  --bg: [from brand];
  --card: [slightly off from bg];
  --text: [high contrast against bg];
  --muted: [for captions only, NOT body text];
  --accent: [brand primary];
  --accent-light: [accent at 8% opacity];
  --border: [subtle divider];
}
```

### Standard Easing

The entire cinematic modules library uses one easing curve for interactive transitions. Use it everywhere:
```css
transition: all 0.4s cubic-bezier(.16, 1, .3, 1);
```

### Site Structure

```
1. HERO — Scroll-driven canvas (300vh, sticky inner, JPEG frame sequence via gsap.to + snap)
2. CINEMATIC MODULES — 2-4 modules from the library woven into content sections
3. SERVICES / FEATURES — Business offerings
4. ABOUT / STORY — Business copy
5. CONTACT / CTA — Phone, email, address
6. FOOTER — Minimal + attribution bar
```

### Hero Content Layout

Hero text must be a tight vertical stack covering the screen. The business name is the largest element.

```
[Business Name]          ← 7-9vw, weight 800
[Tagline]                ← 1.2-1.5rem, weight 300, letter-spacing
[CTA Button]             ← Accent bg, pill shape
```

### Cinematic Modules Integration

Choose 2-4 modules from the library based on business type:

| Business Type | Recommended Modules |
|--------------|-------------------|
| Restaurant | Sticky Stack, Text Mask Reveal, Kinetic Marquee |
| Salon/Spa | Cursor-Reactive, Accordion Slider, Mesh Gradient |
| Fitness | Horizontal Scroll, Particle Button, Glitch Effect |
| Real Estate | Zoom Parallax, Split Screen Scroll, View Transitions |
| E-commerce | Coverflow Carousel, Flip Cards, Sticky Cards |
| Creative Agency | Text Scramble, Drag-to-Pan, Cursor Reveal |

### HARD RULES

1. **Single HTML file** — everything in one file
2. **No placeholder content** — use real brand data from Step 1
3. **Mobile responsive** — must work on all screen sizes
4. **Performance** — lazy load images, optimize animations
5. **Accessibility** — proper alt text, semantic HTML, keyboard nav
6. **Hero video** — must autoplay, muted, looped
