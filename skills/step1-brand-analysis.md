# Cinematic Sites

## Step 1: Brand Analysis

Analyze an existing website or business to extract brand identity, colors, typography, imagery style, and content structure. This forms the foundation for every design decision.

### What This Step Does

1. **Scrape target URL** — pull page title, meta description, logo, primary images
2. **Extract brand palette** — dominant colors from logo + hero imagery
3. **Identify typography** — font families used, heading vs body styles
4. **Map content structure** — sections, CTAs, navigation patterns
5. **Assess current quality** — performance score, mobile readiness, design era

---

### Input

Provide the client's existing website URL, or if they don't have one:
- Business name
- Industry/niche
- Target audience
- Competitors to reference

### Output

A `brand-profile.json` containing:

```json
{
  "business": {
    "name": "Example Restaurant",
    "industry": "food-and-beverage",
    "tagline": "Authentic since 1985"
  },
  "palette": {
    "primary": "#1a1a2e",
    "secondary": "#e8a040",
    "accent": "#c97b1a",
    "background": "#0a0a0f",
    "text": "#e8e6e3"
  },
  "typography": {
    "heading": "Outfit",
    "body": "Outfit",
    "accent": "Noto Serif JP"
  },
  "mood": "dark-premium",
  "content_sections": ["hero", "menu", "story", "gallery", "contact"]
}
```

### HARD RULES (ENFORCE EVERY BUILD)

These override any defaults. No exceptions.

1. **Always extract real colors** — never guess, use color-thief or similar
2. **Mobile-first analysis** — check mobile viewport before desktop
3. **Respect existing branding** — enhance, don't reinvent
4. **Document everything** — every decision needs a "why"
5. **No stock content** — use the client's actual text and images
