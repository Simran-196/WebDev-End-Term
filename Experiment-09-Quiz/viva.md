# Experiment 9 (Practical 6) — Timed Quiz App, Leaderboard & Emoji Picker (Viva Notes)
**Student:** Simran | **Project:** Simran Space & Science Quiz

## Single-Timer Observation ("One timer only")
In `code/app.js`, `nextQuestion()` calls `clearInterval(tick)` before starting a new `setInterval(...)`, and `submitChoice()` calls `clearInterval(tick)` as soon as an answer is submitted. If you forget to stop the old timer first, multiple intervals stay alive at the same time and all decrement `secs` every second—so the countdown bar shrinks at 2×, 3×, or faster speed, seconds skip unevenly on screen, and questions time out or advance prematurely.

## Viva Questions & Answers

### 1. What can go wrong if two timers are running at once?
Both `setInterval` callbacks decrement the shared `secs` variable in parallel, so time runs out twice as fast (or faster as more questions pass). That causes the countdown text (`#clock-lbl`) and progress bar (`#clock-bar`) to jump erratically, locks questions before the player has 15 seconds, awards fewer bonus points, and can trigger overlapping `submitChoice(-1)` timeouts that skip questions.

### 2. How does your program know which screen to show?
All three screens—`#view-start`, `#view-play`, and `#view-end`—share the `.view` class, and visibility is toggled using the `.is-hidden` CSS class. The `openView(id)` helper hides every `.view` element (`classList.add("is-hidden")`) and removes `.is-hidden` only from the target screen (`el(id).classList.remove("is-hidden")`). The quiz flow calls `openView("#view-play")` when starting or retrying and `openView("#view-end")` after the final question (`step < bank.length` becomes false).

### 3. Why do we use one click listener on the options container instead of one on each button?
`nextQuestion()` destroys and recreates the four `.choice-btn` buttons every time a new question loads. Attaching **one delegated click listener** on the permanent `#choices` container (`el("#choices").addEventListener("click", ...)`) checks `e.target.matches(".choice-btn")` and reads `Number(e.target.dataset.idx)`. It avoids repeatedly adding/removing four listeners per question, keeps the code shorter and cleaner, and prevents duplicate handlers or stale references.
