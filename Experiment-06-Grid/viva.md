# Experiment 6 (Practical 3) — Page Layout with CSS Grid (Viva Notes)
**Student:** Simran | **Project:** Looma Studio Dashboard & Moodboard Gallery

## Gallery Grid Explanation
With `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))`, widening the screen automatically fits extra columns once another `220px` track becomes available, while `1fr` shares any leftover width evenly. Adding `grid-auto-flow: dense` lets smaller gallery cards jump backward to fill empty holes created by spanning `.wide`, `.tall`, or `.big` items.

## Viva Questions & Answers

### 1. When would you use Grid rather than Flexbox?
CSS Grid is the better tool for **two-dimensional page layouts**—like an admin dashboard with named template areas or a magazine photo gallery where elements span multiple rows and columns simultaneously.

### 2. What does `1fr` mean, and how is it different from `100%`?
`1fr` stands for one fractional unit of the **available leftover space** after fixed track widths (such as the `220px` sidebar) and grid gaps are accounted for. `100%` takes the full container width without subtracting gaps or fixed columns, which breaks layouts with overflow.

### 3. What is the difference between `auto-fit` and a fixed number of columns?
A fixed column count keeps the exact same number of tracks at every screen size until a media query changes it. `auto-fit` combined with `minmax()` adapts the column count fluidly as the viewport resizes.
