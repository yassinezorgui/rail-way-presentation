# Rail Way Presentation 🚂

A beautiful, interactive React-based pitch deck for the Rail Way Wheel of Life coaching platform. Features smooth animations, creative visuals, and a fully navigable slideshow.

## 🚀 Quick Start

```bash
cd /Users/tinou/Public/rail-way-presentation
npm run dev
```

Then open **http://localhost:5173** in your browser.

## 📖 Navigation

- **Arrow Keys** — Navigate between slides (← →)
- **Spacebar** — Next slide
- **Click Buttons** — Manual navigation (Prev/Next)
- **Progress Dots** — Show current slide position

## 🎨 Slides Overview

| # | Title | Concept |
|---|-------|---------|
| 1 | **Problem** | Chaos + falling notifications fade to key words (Overwhelmed, Disconnected, Burnout) |
| 2 | **Solution** | Rail lines converge into a spinning Wheel of Life |
| 3 | **Product** | Stacked cards: Wheel, Journaling, Riley (AI Coach) |
| 4 | **Riley** | Animated waveform + breathing blob + voice Q&A |
| 5 | **Tech & Privacy** | Data flow animation + "No identity. Only patterns." |
| 6 | **Market Opportunity** | Animated growth curve + floating keywords |
| 7 | **Business Model** | Freemium three-tier pricing cards (Free/Premium/Enterprise) |
| 8 | **Impact & Vision** | Sunrise + walking figures + SDG icons | 
| 9 | **Closing** | Minimal black slide with Rail Way logo + tagline |

## 🛠️ Project Structure

```
rail-way-presentation/
├── src/
│   ├── components/
│   │   ├── Slide.jsx                 # Base slide wrapper
│   │   ├── SlideContainer.jsx        # State manager + keyboard nav
│   │   ├── NavigationControls.jsx    # Prev/Next buttons + progress
│   │   ├── AnimatedText.jsx          # Staggered word reveal
│   │   ├── AnimatedWheelOfLife.jsx   # 8-point spinning wheel
│   │   ├── MediaPlaceholder.jsx      # Image/video containers
│   │   └── ParticleEffect.jsx        # Falling notification icons
│   ├── slides/
│   │   ├── Slide1Problem.jsx
│   │   ├── Slide2Solution.jsx
│   │   ├── Slide3Product.jsx
│   │   ├── Slide4Riley.jsx
│   │   ├── Slide5TechPrivacy.jsx
│   │   ├── Slide6Market.jsx
│   │   ├── Slide7Business.jsx
│   │   ├── Slide8Impact.jsx
│   │   └── Slide9Closing.jsx
│   ├── utils/
│   │   ├── animations.js     # Framer Motion presets
│   │   └── colors.js         # Gradients & themes
│   ├── styles/
│   │   └── globals.css       # Global styles & animations
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── index.html
```

## 🎭 Reusable Components

### `Slide`
Base wrapper for all slides with fade transitions.

### `AnimatedText`
Staggered word-by-word reveal animation.

### `AnimatedWheelOfLife`
8-point wheel visualization with animated score fill.

### `MediaPlaceholder`
Flexible placeholder for images, videos, or SVG canvases.

### `ParticleEffect`
Falling notification icons (Mail, Bell, Chat).

## ✨ Key Features

✅ Full keyboard navigation (arrow keys + spacebar)  
✅ Smooth fade transitions between slides  
✅ SVG animations (wheels, rails, waveforms, charts)  
✅ Particle effects (falling notifications)  
✅ Custom gradients & color schemes  
✅ Progress indicator (dots + slide counter)  
✅ Reusable component library  
✅ Built with Framer Motion for 60fps animations  

## 🚀 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

Enjoy! 🎉
