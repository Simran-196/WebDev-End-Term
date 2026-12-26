# Experiment 7 (Practical 4) — CSS Transitions, Keyframe Animations & Dark Mode (Viva Notes)
**Student:** Simran | **Project:** Looma Studio Motion

## Why Animate `transform` and `opacity` Instead of `top`, `left`, or `margin`
Layout properties such as `top`, `left`, and `margin` change element geometry, forcing the browser to recalculate layout (**reflow**) and repaint surrounding elements on every animation frame, which causes jank and higher CPU/battery usage. `transform` (used in `riseUp`, button hover lifts, `.menu-list a::after` underline `scaleX`, and `spinLoader`) and `opacity` are composited on the GPU without triggering reflow or repaint, producing smooth 60fps motion.

## Breakpoint Evidence
- **360px (mobile base styles, no media query):** `.menu-list` wraps below the logo on its own centered row, `.hero-h1` is `1.9rem`, and `.tile-grid` displays cards in **1 column**.
- **768px (`@media (min-width: 768px)`):** `.menu-list` moves back inline on the same row as the logo (`order: 0; width: auto`), `.hero-h1` enlarges to `2.6rem`, and `.tile-grid` switches to **2 columns**.
- **1280px (`@media (min-width: 1100px)`):** `.tile-grid` caps at `max-width: 1100px`, centers horizontally (`margin: 0 auto`), and expands to **3 columns**.

## Viva Questions & Answers

### 1. What is the difference between a transition and an animation?
- A **transition** (`transition: transform 0.2s ease, box-shadow 0.2s ease`) smoothly interpolates a property from one value to another **only when a state changes**—such as `:hover`, `:focus-visible`, `:active`, or adding a class like `.shown`.
- An **animation** (`@keyframes` like `riseUp`, `glowRing`, and `spinLoader`) can start automatically on page load without user interaction, define multiple intermediate stops (`0%`, `70%`, `100%`), delay per item (`animation-delay`), and loop indefinitely (`infinite`).

### 2. Why do developers write mobile-first CSS?
Mobile-first CSS writes the simplest, single-column styles as the default (zero media query overhead) and layers larger tablet/desktop layouts progressively with `@media (min-width: ...)`. It matches how the majority of web traffic loads on phones, avoids overriding desktop rules back down to mobile, and keeps stylesheets smaller and easier to maintain.

### 3. Why should a site respect `prefers-reduced-motion`?
Some users experience dizziness, motion sickness, nausea, or distraction from sliding, pulsing, and spinning effects (vestibular disorders). Including `@media (prefers-reduced-motion: reduce)` with `animation: none !important; transition: none !important;` automatically disables decorative motion for anyone who enabled that accessibility preference in their operating system.
