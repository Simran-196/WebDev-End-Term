# Experiment 4 (Practical 1) — Box Model, Typography & Backgrounds (Viva Notes)
**Student:** Simran | **Project:** Simran Personal Profile Page

## Margin Collapsing Observation
In `code/style.css`, `.profile-card p` sets `margin: 30px 0;` (30px top and 30px bottom). When two `<p>` elements sit directly one above the other inside the same container, the vertical gap between them measures **30px** in DevTools—**not 60px**.

**Why:** CSS collapses adjacent vertical block margins into a single margin equal to the **larger** of the two touching margins (`max(30px, 30px) = 30px`). Margins collapse only vertically (never horizontally), and padding or borders between elements stop collapsing.

## Viva Questions & Answers

### 1. What is the difference between margin and padding?
- **Padding** is the transparent space **inside** the element's border, between the content and the border. An element's background color or image shows through padding, and clicking inside padding still counts as clicking the element. For example, `.profile-card` uses `padding: 18px 22px` for inner breathing room.
- **Margin** is the transparent space **outside** the element's border, pushing neighboring elements away. Backgrounds do not paint into margin, and adjacent vertical margins can collapse. For example, `.profile-card` uses `margin-bottom: 14px` to separate cards, and `main` uses `margin: 26px auto` to center itself.

### 2. What does `background-size: cover` do?
`background-size: cover` scales a background image proportionally so that it **completely covers** the entire container with no empty gaps, preserving its aspect ratio. If the container's proportions differ from the image's proportions, the browser crops the overflowing edges evenly (usually paired with `background-position: center`). *(Note: `.profile-banner` in this project currently uses a `linear-gradient(...)` background; adding a banner photo underneath would use `background-size: cover` so it fills the whole header cleanly.)*

### 3. Why is `border-box` easier to work with than `content-box`?
- Under the default `content-box`, `width` and `height` only measure the inner content. Adding `padding` or `border` increases the element's actual rendered size, which easily breaks multi-column layouts or overflows containers.
- Under `box-sizing: border-box` (used on `body` in `code/style.css`), `padding` and `border` are **included inside** the declared `width` and `height`. If a card is set to `width: 300px`, it stays exactly `300px` wide even after adding padding and a `2px` border.
