# Experiment 5 (Practical 2) — Responsive Flexbox Landing Page & Gallery (Viva Notes)
**Student:** Simran | **Project:** Looma Studio

## Resize Test Observation
In `code/style.css`, `.feature-wrap` uses `max-width: 1080px`, `padding: 32px 20px` (40px total horizontal padding), `display: flex`, `flex-wrap: wrap`, and `gap: 18px`. Each `.f-card` uses `flex: 1 1 280px;` (flex basis of `280px`).

Dragging the viewport from `1400px` down to `350px` changes the grid automatically:
- **3 columns (`>= 916px`):** Three `280px` cards plus two `18px` gaps need `876px` inside the container, plus `40px` horizontal padding (`916px` viewport).
- **2 columns (`618px`–`915px`):** Two `280px` cards plus one `18px` gap need `578px` inside the container, plus `40px` horizontal padding (`618px` viewport).
- **1 column (`< 618px`):** Fewer than two `280px` cards fit on one row, so each card drops onto its own row and grows to fill the available width.

**Why no media query was needed:** Combining `flex-wrap: wrap` on the parent with `flex: 1 1 280px` on each card lets Flexbox recalculate how many cards fit per row continuously as the viewport resizes. Whenever there is not enough room for another `280px` basis plus gap, Flexbox wraps that card to the next row automatically, and `flex-grow: 1` stretches the remaining cards to fill the row evenly.

## Viva Questions & Answers

### 1. What is the difference between `justify-content` and `align-items`?
- **`justify-content`** controls alignment and spacing of flex items along the **main axis** (horizontal left-to-right in `flex-direction: row`, or vertical top-to-bottom in `flex-direction: column`).
- **`align-items`** controls alignment of flex items along the **cross axis** (perpendicular to the main axis—vertical in a row, horizontal in a column).
- For example, `.banner-hero` uses `flex-direction: column`, so `justify-content: center` centers it vertically and `align-items: center` centers it horizontally.

### 2. What do the three values in `flex: 1 1 260px` mean?
`flex` is shorthand for `flex-grow flex-shrink flex-basis`:
1. **`1` (`flex-grow`):** How much the item is allowed to grow to absorb leftover space in the row (sharing extra space equally with siblings that also have `1`).
2. **`1` (`flex-shrink`):** How much the item is allowed to shrink if the container becomes narrower than the combined widths of its items.
3. **`260px` (`flex-basis`):** The item's ideal starting size along the main axis before growing or shrinking. *(Note: in this project's `code/style.css`, `.f-card` uses `flex: 1 1 280px` with the same behavior.)*

### 3. When would you choose Flexbox instead of Grid?
Choose **Flexbox** for **one-dimensional layouts** where items flow along a single row or column—such as `.site-nav` (logo left, links and CTA right), `.banner-hero` (centered vertical stack), sticky footers (`body` as a flex column), or wrapping equal-height cards where the `"Learn more"` link uses `margin-top: auto` to pin to the bottom. Choose **CSS Grid** when you need strict alignment across **both rows and columns** at once.
