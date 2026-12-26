# Experiment 4 (Practical 1) — CSS Box Model & Personal Profile Page (Viva Notes)
**Student:** Simran | **Project:** Simran Personal Profile Page

## Box Model Breakdown
This page uses the CSS box model to structure the outer `.page-shell` container and each `.profile-card`:
- **Content:** Text, headings, blockquote, skills list, and the circular profile image inside `.avatar`.
- **Padding:** Inner breathing room such as `padding: 18px 22px` on `.profile-card` and `padding: 34px clamp(22px, 4vw, 56px)` on `.profile-banner`.
- **Border:** Visible frames such as `border: 2px solid #fce7f3` on cards and `.page-shell`, `border-left: 3px solid #a21caf` on `blockquote`, and `border: 5px solid #55a1ab` around the avatar.
- **Margin:** Outer spacing between elements, including `margin: 0 auto` to center `.page-shell` and `main`, and `margin-bottom: 14px` between `.profile-card` blocks.

## Viva Questions & Answers

### 1. What are the four layers of the CSS box model?
From inside to outside, the four layers are **content**, **padding** (space between content and border), **border** (the visible edge around padding), and **margin** (transparent outer space separating one element from another).

### 2. What does `box-sizing: border-box` do?
By default (`content-box`), an element's `width` and `height` only measure the content, so adding padding or borders makes the element wider than declared. With `box-sizing: border-box`, padding and border are included inside the declared width and height, making layouts much easier to size predictably.

### 3. Why does `margin: 0 auto` center `.page-shell` and `main`?
Setting the left and right margins to `auto` tells the browser to split the remaining horizontal space equally on both sides of a block element that has a constrained width (`width: min(1100px, 100%)` and `width: min(720px, 100%)`).
