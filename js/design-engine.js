/* ═══════════════════════════════════════════════════════════
   UI/UX PRO MAX — Design Intelligence Engine (Browser Edition)
   Converted from Python design_system.py + CSV databases
   ═══════════════════════════════════════════════════════════ */

const DesignEngine = (() => {

  // ════════════════════════════════════════
  // COLOR DATABASE (from colors.csv)
  // ════════════════════════════════════════
  const colorDB = [
    { type: 'SaaS (General)', primary: '#2563EB', onPrimary: '#FFFFFF', secondary: '#3B82F6', accent: '#EA580C', background: '#F8FAFC', foreground: '#1E293B', card: '#FFFFFF', muted: '#E9EFF8', border: '#E2E8F0', notes: 'Trust blue + orange CTA contrast' },
    { type: 'E-commerce', primary: '#059669', onPrimary: '#FFFFFF', secondary: '#10B981', accent: '#EA580C', background: '#ECFDF5', foreground: '#064E3B', card: '#FFFFFF', muted: '#E8F1F3', border: '#A7F3D0', notes: 'Success green + urgency orange' },
    { type: 'E-commerce Luxury', primary: '#1C1917', onPrimary: '#FFFFFF', secondary: '#44403C', accent: '#A16207', background: '#FAFAF9', foreground: '#0C0A09', card: '#FFFFFF', muted: '#E8ECF0', border: '#D6D3D1', notes: 'Premium dark + gold accent' },
    { type: 'Restaurant', primary: '#DC2626', onPrimary: '#FFFFFF', secondary: '#EF4444', accent: '#EA580C', background: '#FEF2F2', foreground: '#7F1D1D', card: '#FFFFFF', muted: '#F0ECEC', border: '#FECACA', notes: 'Warm red + appetite orange' },
    { type: 'Salon / Beauty', primary: '#EC4899', onPrimary: '#FFFFFF', secondary: '#F472B6', accent: '#A16207', background: '#FDF2F8', foreground: '#831843', card: '#FFFFFF', muted: '#F1EEF5', border: '#FBCFE8', notes: 'Premium pink + gold elegance' },
    { type: 'Fitness / Gym', primary: '#DC2626', onPrimary: '#FFFFFF', secondary: '#EF4444', accent: '#059669', background: '#0F172A', foreground: '#F8FAFC', card: '#1E293B', muted: '#1A2332', border: '#334155', notes: 'Energy red + health green on dark' },
    { type: 'Real Estate', primary: '#0F172A', onPrimary: '#FFFFFF', secondary: '#334155', accent: '#A16207', background: '#F8FAFC', foreground: '#020617', card: '#FFFFFF', muted: '#E8ECF1', border: '#E2E8F0', notes: 'Professional navy + gold trust' },
    { type: 'Creative Agency', primary: '#EC4899', onPrimary: '#FFFFFF', secondary: '#F472B6', accent: '#0891B2', background: '#FDF2F8', foreground: '#831843', card: '#FFFFFF', muted: '#F1EEF5', border: '#FBCFE8', notes: 'Bold pink + cyan accent' },
    { type: 'Portfolio', primary: '#18181B', onPrimary: '#FFFFFF', secondary: '#3F3F46', accent: '#2563EB', background: '#FAFAFA', foreground: '#09090B', card: '#FFFFFF', muted: '#E8ECF0', border: '#E4E4E7', notes: 'Monochrome + blue accent' },
    { type: 'Gaming', primary: '#7C3AED', onPrimary: '#FFFFFF', secondary: '#A78BFA', accent: '#F43F5E', background: '#0F0F23', foreground: '#E2E8F0', card: '#1E1C35', muted: '#27273B', border: '#4C1D95', notes: 'Neon purple + rose action' },
    { type: 'Fintech', primary: '#F59E0B', onPrimary: '#0F172A', secondary: '#FBBF24', accent: '#8B5CF6', background: '#0F172A', foreground: '#F8FAFC', card: '#222735', muted: '#272F42', border: '#334155', notes: 'Gold trust + purple tech' },
    { type: 'Healthcare', primary: '#0891B2', onPrimary: '#FFFFFF', secondary: '#22D3EE', accent: '#059669', background: '#ECFEFF', foreground: '#164E63', card: '#FFFFFF', muted: '#E8F1F6', border: '#A5F3FC', notes: 'Calm cyan + health green' },
    { type: 'Education', primary: '#4F46E5', onPrimary: '#FFFFFF', secondary: '#818CF8', accent: '#EA580C', background: '#EEF2FF', foreground: '#1E1B4B', card: '#FFFFFF', muted: '#EBEEF8', border: '#C7D2FE', notes: 'Playful indigo + energetic orange' },
    { type: 'AI / Tech', primary: '#7C3AED', onPrimary: '#FFFFFF', secondary: '#A78BFA', accent: '#0891B2', background: '#FAF5FF', foreground: '#1E1B4B', card: '#FFFFFF', muted: '#ECEEF9', border: '#DDD6FE', notes: 'AI purple + cyan interactions' },
    { type: 'Productivity', primary: '#0D9488', onPrimary: '#FFFFFF', secondary: '#14B8A6', accent: '#EA580C', background: '#F0FDFA', foreground: '#134E4A', card: '#FFFFFF', muted: '#E8F1F4', border: '#99F6E4', notes: 'Teal focus + action orange' },
    { type: 'Social Media', primary: '#E11D48', onPrimary: '#FFFFFF', secondary: '#FB7185', accent: '#2563EB', background: '#FFF1F2', foreground: '#881337', card: '#FFFFFF', muted: '#F0ECF2', border: '#FECDD3', notes: 'Vibrant rose + engagement blue' },
  ];

  // Dark mode variants — auto-generated from light palettes
  function getDarkVariant(palette) {
    return {
      ...palette,
      background: '#0a0a0f',
      foreground: '#e8e6e3',
      card: '#1a1a1e',
      muted: '#1e1e24',
      border: '#2a2a2e',
    };
  }

  // ════════════════════════════════════════
  // TYPOGRAPHY DATABASE (from typography.csv)
  // ════════════════════════════════════════
  const typographyDB = [
    { name: 'Classic Elegant', category: 'Serif + Sans', heading: 'Playfair Display', body: 'Inter', mood: 'elegant, luxury, sophisticated', bestFor: 'Luxury brands, fashion, spa, beauty', cssImport: "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=Inter:wght@300;400;500;600;700|Playfair+Display:wght@400;500;600;700' },
    { name: 'Modern Professional', category: 'Sans + Sans', heading: 'Poppins', body: 'Open Sans', mood: 'modern, professional, clean', bestFor: 'SaaS, corporate, startups', cssImport: "@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=Open+Sans:wght@300;400;500;600;700|Poppins:wght@400;500;600;700' },
    { name: 'Tech Startup', category: 'Sans + Sans', heading: 'Space Grotesk', body: 'DM Sans', mood: 'tech, startup, modern', bestFor: 'Tech companies, SaaS, AI products', cssImport: "@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=DM+Sans:wght@400;500;700|Space+Grotesk:wght@400;500;600;700' },
    { name: 'Geometric Modern', category: 'Sans + Sans', heading: 'Outfit', body: 'Work Sans', mood: 'geometric, modern, clean', bestFor: 'General, portfolios, agencies, landing pages', cssImport: "@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Work+Sans:wght@300;400;500;600;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=Outfit:wght@300;400;500;600;700|Work+Sans:wght@300;400;500;600;700' },
    { name: 'Bold Statement', category: 'Display + Sans', heading: 'Bebas Neue', body: 'Source Sans 3', mood: 'bold, impactful, dramatic', bestFor: 'Marketing, portfolios, agencies, sports', cssImport: "@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Source+Sans+3:wght@300;400;500;600;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=Bebas+Neue|Source+Sans+3:wght@300;400;500;600;700' },
    { name: 'Wellness Calm', category: 'Serif + Sans', heading: 'Lora', body: 'Raleway', mood: 'calm, wellness, natural', bestFor: 'Health, wellness, spa, meditation', cssImport: "@import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&family=Raleway:wght@300;400;500;600;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=Lora:wght@400;500;600;700|Raleway:wght@300;400;500;600;700' },
    { name: 'Retro Vintage', category: 'Display + Serif', heading: 'Abril Fatface', body: 'Merriweather', mood: 'retro, vintage, nostalgic', bestFor: 'Vintage brands, restaurants, breweries', cssImport: "@import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Merriweather:wght@300;400;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=Abril+Fatface|Merriweather:wght@300;400;700' },
    { name: 'Japanese Elegant', category: 'Serif + Sans', heading: 'Noto Serif JP', body: 'Noto Sans JP', mood: 'japanese, elegant, traditional', bestFor: 'Japanese sites, restaurants, cultural', cssImport: "@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700&family=Noto+Serif+JP:wght@400;500;600;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=Noto+Sans+JP:wght@300;400;500;700|Noto+Serif+JP:wght@400;500;600;700' },
    { name: 'Minimal Swiss', category: 'Sans + Sans', heading: 'Inter', body: 'Inter', mood: 'minimal, clean, swiss', bestFor: 'Dashboards, admin panels, design systems', cssImport: "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=Inter:wght@300;400;500;600;700' },
    { name: 'Playful Creative', category: 'Display + Sans', heading: 'Fredoka', body: 'Nunito', mood: 'playful, friendly, fun', bestFor: "Children's apps, educational, gaming", cssImport: "@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@300;400;500;600;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=Fredoka:wght@400;500;600;700|Nunito:wght@300;400;500;600;700' },
    { name: 'Luxury Serif', category: 'Serif + Sans', heading: 'Cormorant', body: 'Montserrat', mood: 'luxury, high-end, fashion', bestFor: 'Fashion, luxury e-commerce, jewelry', cssImport: "@import url('https://fonts.googleapis.com/css2?family=Cormorant:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=Cormorant:wght@400;500;600;700|Montserrat:wght@300;400;500;600;700' },
    { name: 'Fashion Forward', category: 'Sans + Sans', heading: 'Syne', body: 'Manrope', mood: 'fashion, avant-garde, creative', bestFor: 'Fashion, creative agencies, art galleries', cssImport: "@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=Manrope:wght@300;400;500;600;700|Syne:wght@400;500;600;700' },
    { name: 'Developer Mono', category: 'Mono + Sans', heading: 'JetBrains Mono', body: 'IBM Plex Sans', mood: 'code, developer, technical', bestFor: 'Developer tools, documentation, tech blogs', cssImport: "@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=IBM+Plex+Sans:wght@300;400;500;600;700|JetBrains+Mono:wght@400;500;600;700' },
    { name: 'Friendly SaaS', category: 'Sans + Sans', heading: 'Plus Jakarta Sans', body: 'Plus Jakarta Sans', mood: 'friendly, modern, saas', bestFor: 'SaaS products, web apps, dashboards', cssImport: "@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');", googleUrl: 'https://fonts.google.com/share?selection.family=Plus+Jakarta+Sans:wght@300;400;500;600;700' },
  ];

  // ════════════════════════════════════════
  // STYLE DATABASE (from styles.csv)
  // ════════════════════════════════════════
  const styleDB = [
    { name: 'Minimalism & Swiss', type: 'General', keywords: 'clean, simple, spacious, functional, white space', effects: 'Subtle hover (200-250ms), smooth transitions, sharp shadows if any', bestFor: 'Enterprise, dashboards, SaaS', performance: '⚡ Excellent', accessibility: '✓ WCAG AAA', vars: '--border-radius: 0px, --spacing: 2rem' },
    { name: 'Neumorphism', type: 'General', keywords: 'soft UI, embossed, debossed, subtle depth, rounded', effects: 'Soft box-shadow (multiple layers), smooth press (150ms)', bestFor: 'Health/wellness, meditation, fitness', performance: '⚡ Good', accessibility: '⚠ Low contrast', vars: '--border-radius: 14px, --shadow: soft multi-layer' },
    { name: 'Glassmorphism', type: 'General', keywords: 'frosted glass, transparent, blurred background, layered', effects: 'Backdrop blur (10-20px), subtle border, light reflection, Z-depth', bestFor: 'Modern SaaS, financial dashboards, lifestyle apps', performance: '⚠ Good', accessibility: '⚠ Ensure 4.5:1', vars: '--blur-amount: 15px, --glass-opacity: 0.15' },
    { name: 'Brutalism', type: 'General', keywords: 'raw, unpolished, stark, high contrast, anti-design', effects: 'No smooth transitions (instant), sharp corners, bold typography', bestFor: 'Design portfolios, artistic projects, tech blogs', performance: '⚡ Excellent', accessibility: '✓ WCAG AAA', vars: '--border-radius: 0px, --transition: none' },
    { name: '3D & Hyperrealism', type: 'General', keywords: 'depth, realistic textures, 3D models, spatial, immersive', effects: 'WebGL/Three.js 3D, realistic shadows, parallax (3-5 layers)', bestFor: 'Gaming, product showcase, immersive experiences', performance: '❌ Poor', accessibility: '⚠ Not accessible', vars: '--perspective: 1000px, --parallax-layers: 5' },
    { name: 'Aurora UI', type: 'General', keywords: 'vibrant gradients, smooth blend, Northern Lights, luminous', effects: 'Flowing CSS/SVG gradients, subtle 8-12s animations, color layering', bestFor: 'Modern SaaS, creative agencies, branding, hero sections', performance: '⚠ Good', accessibility: '⚠ Text contrast', vars: '--gradient-colors: complementary, --animation: 8-12s' },
    { name: 'Dark Mode (OLED)', type: 'General', keywords: 'dark theme, low light, high contrast, deep black, OLED', effects: 'Minimal glow (text-shadow), dark-to-light transitions, high readability', bestFor: 'Night apps, coding platforms, entertainment', performance: '⚡ Excellent', accessibility: '✓ WCAG AAA', vars: '--bg-black: #000000, --text: #FFFFFF' },
    { name: 'Claymorphism', type: 'General', keywords: 'soft 3D, chunky, playful, toy-like, bubbly, rounded', effects: 'Inner+outer shadows, soft press (200ms), fluffy elements', bestFor: 'Educational apps, children, creative tools, onboarding', performance: '⚡ Good', accessibility: '⚠ Ensure 4.5:1', vars: '--border-radius: 20px, --border-width: 3-4px' },
    { name: 'Retro-Futurism', type: 'General', keywords: 'vintage sci-fi, 80s, neon glow, cyberpunk, synthwave', effects: 'CRT scanlines, neon glow, glitch effects', bestFor: 'Gaming, entertainment, music, tech brands', performance: '⚠ Moderate', accessibility: '⚠ High contrast/strain', vars: '--neon-colors: #0080FF #FF006E #00FFFF' },
    { name: 'Flat Design', type: 'General', keywords: '2D, minimalist, bold colors, no shadows, clean, icon-heavy', effects: 'No gradients/shadows, simple hover (color/opacity shift)', bestFor: 'Web apps, mobile, startup MVPs, dashboards', performance: '⚡ Excellent', accessibility: '✓ WCAG AAA', vars: '--shadow: none, --gradient: none' },
    { name: 'Liquid Glass', type: 'General', keywords: 'flowing glass, morphing, smooth transitions, iridescent', effects: 'Morphing elements (SVG/CSS), fluid animations (400-600ms), dynamic blur', bestFor: 'Premium SaaS, high-end e-commerce, luxury', performance: '⚠ Moderate-Poor', accessibility: '⚠ Text contrast', vars: '--morph-duration: 400-600ms, --blur: 15px' },
    { name: 'Vibrant & Block-based', type: 'General', keywords: 'bold, energetic, playful, block layout, geometric', effects: 'Large sections (48px+ gaps), animated patterns, bold hover, scroll-snap', bestFor: 'Startups, creative agencies, gaming, social', performance: '⚡ Good', accessibility: '◐ Ensure WCAG', vars: '--block-gap: 48px, --typography-size: 32px+' },
  ];

  // ════════════════════════════════════════
  // INDUSTRY → STYLE/TYPO MAPPING
  // ════════════════════════════════════════
  const industryMap = {
    'restaurant': {
      colorMatch: ['Restaurant'],
      styleMatch: ['Aurora UI', 'Dark Mode (OLED)', 'Glassmorphism'],
      typoMatch: ['Retro Vintage', 'Japanese Elegant', 'Classic Elegant'],
      moodOverride: { dark: 'Dark Mode (OLED)', light: 'Minimalism & Swiss', mixed: 'Aurora UI' }
    },
    'salon': {
      colorMatch: ['Salon / Beauty', 'E-commerce Luxury'],
      styleMatch: ['Glassmorphism', 'Neumorphism', 'Aurora UI'],
      typoMatch: ['Classic Elegant', 'Luxury Serif', 'Wellness Calm'],
      moodOverride: { dark: 'Dark Mode (OLED)', light: 'Neumorphism', mixed: 'Glassmorphism' }
    },
    'fitness': {
      colorMatch: ['Fitness / Gym'],
      styleMatch: ['Dark Mode (OLED)', 'Brutalism', 'Vibrant & Block-based'],
      typoMatch: ['Bold Statement', 'Tech Startup', 'Modern Professional'],
      moodOverride: { dark: 'Dark Mode (OLED)', light: 'Flat Design', mixed: 'Vibrant & Block-based' }
    },
    'real-estate': {
      colorMatch: ['Real Estate', 'E-commerce Luxury'],
      styleMatch: ['Minimalism & Swiss', 'Glassmorphism', 'Liquid Glass'],
      typoMatch: ['Modern Professional', 'Classic Elegant', 'Geometric Modern'],
      moodOverride: { dark: 'Dark Mode (OLED)', light: 'Minimalism & Swiss', mixed: 'Glassmorphism' }
    },
    'ecommerce': {
      colorMatch: ['E-commerce', 'E-commerce Luxury'],
      styleMatch: ['Flat Design', 'Glassmorphism', 'Minimalism & Swiss'],
      typoMatch: ['Modern Professional', 'Friendly SaaS', 'Geometric Modern'],
      moodOverride: { dark: 'Dark Mode (OLED)', light: 'Flat Design', mixed: 'Aurora UI' }
    },
    'agency': {
      colorMatch: ['Creative Agency', 'Portfolio'],
      styleMatch: ['Glassmorphism', 'Aurora UI', '3D & Hyperrealism'],
      typoMatch: ['Fashion Forward', 'Bold Statement', 'Geometric Modern'],
      moodOverride: { dark: '3D & Hyperrealism', light: 'Glassmorphism', mixed: 'Aurora UI' }
    },
    'other': {
      colorMatch: ['SaaS (General)', 'Portfolio'],
      styleMatch: ['Minimalism & Swiss', 'Glassmorphism', 'Flat Design'],
      typoMatch: ['Modern Professional', 'Minimal Swiss', 'Geometric Modern'],
      moodOverride: { dark: 'Dark Mode (OLED)', light: 'Minimalism & Swiss', mixed: 'Glassmorphism' }
    }
  };

  // ════════════════════════════════════════
  // SEARCH ENGINE (BM25-inspired)
  // ════════════════════════════════════════
  function searchColors(query) {
    const q = query.toLowerCase();
    const scored = colorDB.map(c => {
      let score = 0;
      const searchStr = `${c.type} ${c.notes}`.toLowerCase();
      q.split(/\s+/).forEach(word => {
        if (searchStr.includes(word)) score += 5;
        if (c.type.toLowerCase().includes(word)) score += 10;
      });
      return { ...c, score };
    });
    return scored.sort((a, b) => b.score - a.score).filter(s => s.score > 0);
  }

  function searchTypography(query) {
    const q = query.toLowerCase();
    const scored = typographyDB.map(t => {
      let score = 0;
      const searchStr = `${t.name} ${t.mood} ${t.bestFor}`.toLowerCase();
      q.split(/\s+/).forEach(word => {
        if (searchStr.includes(word)) score += 5;
        if (t.mood.toLowerCase().includes(word)) score += 8;
        if (t.bestFor.toLowerCase().includes(word)) score += 10;
      });
      return { ...t, score };
    });
    return scored.sort((a, b) => b.score - a.score).filter(s => s.score > 0);
  }

  function searchStyles(query) {
    const q = query.toLowerCase();
    const scored = styleDB.map(s => {
      let score = 0;
      const searchStr = `${s.name} ${s.keywords} ${s.bestFor}`.toLowerCase();
      q.split(/\s+/).forEach(word => {
        if (searchStr.includes(word)) score += 5;
        if (s.keywords.toLowerCase().includes(word)) score += 8;
        if (s.name.toLowerCase().includes(word)) score += 15;
      });
      return { ...s, score };
    });
    return scored.sort((a, b) => b.score - a.score).filter(s => s.score > 0);
  }

  // ════════════════════════════════════════
  // DESIGN SYSTEM GENERATOR
  // ════════════════════════════════════════
  function generateDesignSystem({ businessName, industry, mood, url }) {
    const mapping = industryMap[industry] || industryMap['other'];

    // 1. Select Color Palette
    let colorPalette = colorDB.find(c =>
      mapping.colorMatch.some(m => c.type.toLowerCase().includes(m.toLowerCase()))
    ) || colorDB[0];

    // Apply dark mode if mood is dark
    if (mood === 'dark') {
      colorPalette = getDarkVariant(colorPalette);
    }

    // 2. Select Style
    const preferredStyleName = mapping.moodOverride[mood] || mapping.styleMatch[0];
    const selectedStyle = styleDB.find(s => s.name === preferredStyleName) || styleDB[0];

    // 3. Select Typography
    const typoPrefs = mapping.typoMatch;
    const selectedTypo = typographyDB.find(t =>
      typoPrefs.some(p => t.name === p)
    ) || typographyDB[0];

    // 4. Generate CSS variables
    const cssVariables = generateCSSVariables(colorPalette, selectedStyle, selectedTypo, mood);

    // 5. Build full system
    return {
      project: businessName,
      industry: industry,
      mood: mood,
      url: url || null,
      timestamp: new Date().toISOString(),

      colors: {
        primary: colorPalette.primary,
        onPrimary: colorPalette.onPrimary,
        secondary: colorPalette.secondary,
        accent: colorPalette.accent,
        background: colorPalette.background,
        foreground: colorPalette.foreground,
        card: colorPalette.card,
        muted: colorPalette.muted,
        border: colorPalette.border,
        notes: colorPalette.notes,
        productType: colorPalette.type,
      },

      typography: {
        pairingName: selectedTypo.name,
        heading: selectedTypo.heading,
        body: selectedTypo.body,
        mood: selectedTypo.mood,
        bestFor: selectedTypo.bestFor,
        cssImport: selectedTypo.cssImport,
        googleUrl: selectedTypo.googleUrl,
      },

      style: {
        name: selectedStyle.name,
        keywords: selectedStyle.keywords,
        effects: selectedStyle.effects,
        bestFor: selectedStyle.bestFor,
        performance: selectedStyle.performance,
        accessibility: selectedStyle.accessibility,
        vars: selectedStyle.vars,
      },

      cssVariables: cssVariables,

      checklist: [
        'No emojis as icons (use SVG: Heroicons/Lucide)',
        'cursor-pointer on all clickable elements',
        'Hover states with smooth transitions (150-300ms)',
        'Light mode: text contrast 4.5:1 minimum',
        'Focus states visible for keyboard nav',
        'prefers-reduced-motion respected',
        'Responsive: 375px, 768px, 1024px, 1440px',
      ],

      alternatives: {
        styles: mapping.styleMatch.filter(s => s !== selectedStyle.name),
        typography: mapping.typoMatch.filter(t => t !== selectedTypo.name),
      }
    };
  }

  // ════════════════════════════════════════
  // CSS VARIABLES GENERATOR
  // ════════════════════════════════════════
  function generateCSSVariables(colors, style, typo, mood) {
    return `:root {
  /* ═══ UI/UX Pro Max — Generated Design System ═══ */

  /* Colors */
  --color-primary: ${colors.primary};
  --color-on-primary: ${colors.onPrimary};
  --color-secondary: ${colors.secondary};
  --color-accent: ${colors.accent};
  --color-background: ${colors.background};
  --color-foreground: ${colors.foreground};
  --color-card: ${colors.card};
  --color-muted: ${colors.muted};
  --color-border: ${colors.border};
  --color-destructive: #DC2626;

  /* Typography */
  --font-heading: '${typo.heading}', sans-serif;
  --font-body: '${typo.body}', sans-serif;

  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  --space-3xl: 64px;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
  --shadow-lg: 0 10px 15px rgba(0,0,0,0.1);
  --shadow-xl: 0 20px 25px rgba(0,0,0,0.15);

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease;
  --transition-slow: 400ms ease;
}`;
  }

  // ════════════════════════════════════════
  // FORMATTED OUTPUT
  // ════════════════════════════════════════
  function formatAsCard(ds) {
    return `
<div class="ds-generated-card">
  <div class="ds-header">
    <span class="ds-badge">UI/UX PRO MAX</span>
    <h3 class="ds-title">Design System: ${ds.project}</h3>
    <span class="ds-meta">${ds.colors.productType} · ${ds.mood} mode · ${ds.style.name}</span>
  </div>

  <div class="ds-section">
    <h4>🎨 Color Palette <span class="ds-hint">${ds.colors.notes}</span></h4>
    <div class="ds-color-swatches">
      <div class="ds-swatch" style="background:${ds.colors.primary}"><span>Primary</span><code>${ds.colors.primary}</code></div>
      <div class="ds-swatch" style="background:${ds.colors.secondary}"><span>Secondary</span><code>${ds.colors.secondary}</code></div>
      <div class="ds-swatch" style="background:${ds.colors.accent}"><span>Accent</span><code>${ds.colors.accent}</code></div>
      <div class="ds-swatch" style="background:${ds.colors.background};color:${ds.colors.foreground};border:1px solid ${ds.colors.border}"><span>BG</span><code>${ds.colors.background}</code></div>
      <div class="ds-swatch" style="background:${ds.colors.foreground};color:${ds.colors.background}"><span>Text</span><code>${ds.colors.foreground}</code></div>
    </div>
  </div>

  <div class="ds-section">
    <h4>🔤 Typography: ${ds.typography.pairingName}</h4>
    <div class="ds-typo-preview">
      <div class="ds-typo-heading" style="font-family:${ds.typography.heading},sans-serif">
        <span class="ds-typo-label">Heading</span>
        ${ds.typography.heading}
      </div>
      <div class="ds-typo-body" style="font-family:${ds.typography.body},sans-serif">
        <span class="ds-typo-label">Body</span>
        ${ds.typography.body}
      </div>
      <span class="ds-typo-mood">${ds.typography.mood}</span>
    </div>
  </div>

  <div class="ds-section">
    <h4>✨ Style: ${ds.style.name}</h4>
    <div class="ds-style-tags">
      ${ds.style.keywords.split(',').slice(0,6).map(k => `<span class="ds-tag">${k.trim()}</span>`).join('')}
    </div>
    <div class="ds-style-meta">
      <span>${ds.style.performance}</span>
      <span>${ds.style.accessibility}</span>
    </div>
    <div class="ds-effects">${ds.style.effects}</div>
  </div>

  <div class="ds-section">
    <h4>📋 Pre-Delivery Checklist</h4>
    <div class="ds-checklist">
      ${ds.checklist.map(item => `<label class="ds-check-item"><input type="checkbox"><span>${item}</span></label>`).join('')}
    </div>
  </div>

  <div class="ds-section">
    <h4>🔀 Alternatives</h4>
    <div class="ds-alternatives">
      <div><strong>Other Styles:</strong> ${ds.alternatives.styles.join(', ') || 'None'}</div>
      <div><strong>Other Fonts:</strong> ${ds.alternatives.typography.join(', ') || 'None'}</div>
    </div>
  </div>

  <div class="ds-section ds-code-section">
    <h4>📄 CSS Variables <button class="ds-copy-btn" onclick="DesignEngine.copyCSS()">Copy</button></h4>
    <pre class="ds-code"><code>${ds.cssVariables.replace(/</g,'&lt;')}</code></pre>
  </div>
</div>`;
  }

  function formatAsChatMessage(ds) {
    return `🎨 <strong>Design System Generated</strong> by UI/UX Pro Max

<strong>Color Palette:</strong> ${ds.colors.productType}
• Primary: <span style="color:${ds.colors.primary};font-weight:600">${ds.colors.primary}</span>
• Accent: <span style="color:${ds.colors.accent};font-weight:600">${ds.colors.accent}</span>
• ${ds.colors.notes}

<strong>Typography:</strong> ${ds.typography.pairingName}
• Heading: ${ds.typography.heading}
• Body: ${ds.typography.body}

<strong>Style:</strong> ${ds.style.name}
• ${ds.style.effects}
• ${ds.style.performance} | ${ds.style.accessibility}

CSS variables + full checklist ready in the Design System panel →`;
  }

  // ════════════════════════════════════════
  // CLIPBOARD
  // ════════════════════════════════════════
  let lastCSS = '';
  function copyCSS() {
    navigator.clipboard.writeText(lastCSS).then(() => {
      const btn = document.querySelector('.ds-copy-btn');
      if (btn) { btn.textContent = '✓ Copied!'; setTimeout(() => btn.textContent = 'Copy', 2000); }
    });
  }

  // ════════════════════════════════════════
  // PUBLIC API
  // ════════════════════════════════════════
  return {
    generate: generateDesignSystem,
    formatAsCard,
    formatAsChatMessage,
    searchColors,
    searchTypography,
    searchStyles,
    copyCSS,
    getLastCSS: () => lastCSS,
    setLastCSS: (css) => { lastCSS = css; },
    colorDB,
    typographyDB,
    styleDB,
  };
})();
