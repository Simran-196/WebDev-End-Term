# Experiment 6 (Practical 3) — CSS Grid Admin Dashboard & Photo Gallery (Viva Notes)
**Student:** Simran | **Project:** Looma Studio Dashboard & Moodboard Gallery

## Gallery Grid Explanation
In `code/style.css`, `.wall-grid` defines:
```css
grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
grid-auto-rows: 180px;
grid-auto-flow: dense;
gap: 12px;
```
- **What happens when you widen the window:** The browser keeps creating as many columns as fit at a minimum width of `220px` (plus `12px` gaps). Whenever the viewport becomes wide enough for one more `220px` track, a new column appears automatically without a media query. Any leftover pixels smaller than `220px` are shared equally across all visible columns because of `1fr`.
- **What `grid-auto-flow: dense` ("fill gaps") does:** Large spanning cards (`.span-col`, `.span-row`, `.span-both`) sometimes leave empty holes behind when a card does not fit at the end of a row. Setting `grid-auto-flow: dense` tells Grid to backtrack and pack smaller later items into those earlier empty cells so the gallery has no holes.

## Viva Questions & Answers

### 1. When would you use Grid rather than Flexbox?
Use **CSS Grid** for **two-dimensional layouts** where elements must align across both rows and columns at the same time—like `.admin-grid` (header, sidebar, three KPI cards, chart, activity table, and footer placed with `grid-template-areas`) or `.wall-grid` (items spanning multiple rows and columns). On screens `<= 800px`, Grid also lets us rearrange the entire dashboard layout purely in CSS with zero HTML changes. Use **Flexbox** for simpler single-row or single-column components like navbars or button groups.

### 2. What does `1fr` mean, and how is it different from `100%`?
`1fr` means **one fraction of the remaining free space** in the grid container *after* subtracting fixed tracks (like the `220px` sidebar in `.admin-grid`) and all `gap` widths. By contrast, `100%` always means the full width of the container before gaps or sibling tracks are subtracted—so putting `100%` on multiple columns with gaps overflows the container, while `220px 1fr 1fr 1fr` divides the leftover space cleanly into three equal columns with no overflow.

### 3. What is the difference between `auto-fit` and a fixed number of columns?
- A **fixed number of columns** (like `repeat(4, 1fr)`) always renders 4 columns regardless of screen size, making cards cramped on phones and overly stretched on ultrawide monitors unless overridden with media queries.
- **`auto-fit`** (paired with `minmax(220px, 1fr)`) dynamically calculates how many tracks fit the current container width—adding columns as the window widens, removing columns as it narrows, and collapsing empty tracks so active items stretch cleanly across the full row.
