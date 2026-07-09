# Portfolio Design Spec

## 1. Visual Theme & Atmosphere
Minimal dark portfolio inspired by the reference site's structure: restrained, gallery-first, mono typography, soft entrance motion, and image cards as the main visual signal.

Keywords: dark, clean, editorial, product-gallery, quiet motion.

## 2. Color Palette & Roles
```css
:root {
  --color-bg: #0e0e0e;
  --color-panel: #151515;
  --color-panel-rgb: 21, 21, 21;
  --color-text: #ffffff;
  --color-muted: #c8c8c8;
  --color-soft: #8f8f8f;
  --color-line: rgba(255, 255, 255, 0.14);
  --color-line-strong: rgba(255, 255, 255, 0.28);
  --color-overlay: rgba(0, 0, 0, 0.72);
}
```

## 3. Typography Rules
Use IBM Plex Mono for a technical, portfolio-gallery mood.

```css
@import url("https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&display=swap");
font-family: "IBM Plex Mono", "Noto Sans SC", monospace;
```

Hero title: 44-56px desktop, 34px mobile. Body text: 15-16px with 1.65 line-height. Letter spacing stays at 0 or mild positive values only.

## 4. Component Stylings
Header: transparent dark layout with logo at left, contact and language controls at right.

Buttons/links: text buttons with opacity transition, clear focus outline, 44px minimum touch target on mobile.

Cards: 8px radius, dark background, overflow hidden, image fills card, subtle zoom on hover, gradient title overlay on hover.

Drawer: fixed right contact panel, dark translucent background, blur <= 12px, slide-in transition.

## 5. Layout Principles
The page uses one centered gallery column. Desktop content max-width is 1200px and gallery width is 70%. Mobile gallery width is 88%. Cards use responsive auto-fit grid tracks.

## 6. Depth & Elevation
Keep elevation quiet: no heavy shadows. Depth comes from image contrast, card hover scale, and the contact drawer border.

## 7. Animation & Interaction
Interaction level: L1/L2.

Entrance: hero and cards fade upward. Hover: image zoom and overlay reveal. Drawer: slide from right. Reduced motion disables transitions and animations.

## 8. Do's And Don'ts
Do keep the gallery image-led. Do keep spacing generous. Do use real project photos. Do keep contact info easy to edit. Do keep dark backgrounds restrained.

Don't add decorative blobs. Don't use large rounded cards. Don't make a marketing landing page. Don't use image-free color blocks. Don't hard-code colors outside variables. Don't let text overflow on mobile.

## 9. Responsive Behavior
Desktop: two to three gallery columns depending on viewport. Tablet: two columns. Mobile: one column, compact header, readable hero copy, drawer width capped to viewport.
