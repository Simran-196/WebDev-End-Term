# Experiment 9 (Practical 6) — Event-Driven Quiz, Emoji Picker & Leaderboard (Viva Notes)
**Student:** Simran | **Project:** Simran WebDev Quiz

## Single-Timer Observation
If an old timer is not stopped with `clearInterval()` before starting the next question's timer, multiple intervals run in parallel and subtract from `timeLeft` every second at 2x or 3x speed, breaking the countdown bar and skipping questions.

## Viva Questions & Answers

### 1. What can go wrong if two timers are running at once?
Both intervals decrement the remaining seconds simultaneously, causing the countdown to race downward, prematurely lock questions, and trigger unintended timeouts.

### 2. How does your program know which screen to show?
Each view (`#start-screen`, `#quiz-screen`, `#result-screen`) is controlled by a `.hidden` CSS class. A helper function hides all `.screen` sections first and removes `.hidden` only from the active screen.

### 3. Why do we use one click listener on the options container instead of one on each button?
Because the four answer buttons are regenerated on every question. A single delegated click handler on the parent `#options` container is cleaner, avoids duplicate listeners, and reads the clicked choice from `dataset.i`.
