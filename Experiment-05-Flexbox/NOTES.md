# Experiment 5 (Practical 2) — Responsive Layout with Flexbox (Viva Notes)
**Student:** Simran | **Project:** Looma Studio

## Resize Test Observation
Dragging the viewport from `1400px` down to `350px` causes the `.f-card` items to reflow naturally from **3 columns** (wide desktop) to **2 columns** (tablet widths around 600px–900px) and **1 column** (mobile widths below ~600px). No media query is required for the card wrap because `flex-wrap: wrap` combined with `flex: 1 1 260px` automatically drops cards to a new row whenever less than `260px` remains.

## Viva Questions & Answers

### 1. What is the difference between `justify-content` and `align-items`?
`justify-content` aligns and spaces flex children along the **main axis** (left-to-right in a row, top-to-bottom in a column). `align-items` positions children along the **cross axis** perpendicular to the main direction.

### 2. What do the three values in `flex: 1 1 260px` mean?
The first `1` (`flex-grow`) allows the card to grow into extra space, the second `1` (`flex-shrink`) allows it to shrink on narrow screens, and `260px` (`flex-basis`) sets its preferred starting width before space distribution.

### 3. When would you choose Flexbox instead of Grid?
Flexbox shines for **one-dimensional components**—navbars, button bars, centered hero stacks, or equal-height cards where items flow along a single axis. CSS Grid is stronger when you need strict alignment across both rows and columns at once.
