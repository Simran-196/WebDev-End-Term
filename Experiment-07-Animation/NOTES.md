# Experiment 7 (Practical 4) — Transitions, Animations & Media Queries (Viva Notes)
**Student:** Simran | **Project:** Looma Studio Motion

## Performance & Breakpoint Notes
- **Why animate `transform` and `opacity` instead of `top`, `left`, or `margin`:** Animating layout properties (`top`, `left`, `margin`) forces the browser to recalculate geometry (reflow) every frame. `transform` and `opacity` are handled by the GPU compositor, keeping animations fluid and battery-friendly.
- **Breakpoint changes:**
  - **360px (Mobile base):** Stacked single-column cards and centered second-row navbar links.
  - **768px (Tablet):** Inline single-row navbar, larger hero display title, and 2-column card layout.
  - **1280px (Desktop):** Centered `1100px` max-width container displaying 3 columns of cards.

## Viva Questions & Answers

### 1. What is the difference between a transition and an animation?
A **transition** smoothly animates a property between two values only when a state changes (like hover or focus). An **animation** (`@keyframes`) can start automatically, run through multiple timed stages, and repeat continuously without user interaction.

### 2. Why do developers write mobile-first CSS?
Writing mobile base styles first keeps CSS lightweight and progressive: small screens load minimal rules by default, and larger viewports layer on multi-column layouts using `min-width` queries.

### 3. Why should a site respect `prefers-reduced-motion`?
Some visitors experience motion sickness or visual discomfort from sliding, spinning, or pulsing effects. Checking `@media (prefers-reduced-motion: reduce)` turns off decorative motion automatically for users who enabled that OS accessibility setting.
