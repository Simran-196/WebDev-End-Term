# Experiment 8 (Practical 5) — Interactive DOM To-Do List & Sticky Notes Board (Viva Notes)
**Student:** Simran | **Project:** Simran Tasks & Pastel Sticky Board

## Security Check (XSS Prevention)
When testing `<img src=x onerror=alert(1)>` as a new task in `#entry-form`:
- **Problem:** If the app inserted user text using `innerHTML` (for example, ``li.innerHTML = `<span>${it.text}</span>` ``), the browser would parse the string as real HTML, try to load broken image `x`, and execute the `onerror=alert(1)` JavaScript payload—a **Cross-Site Scripting (XSS)** vulnerability.
- **Fix in `code/app.js`:** `drawList()` builds elements safely with `document.createElement()` (`li`, `input`, `span`, `button`) and assigns user input exclusively with **`label.textContent = it.text`**. The browser renders `<img src=x onerror=alert(1)>` strictly as harmless plain text, and no alert or script executes.

## Viva Questions & Answers

### 1. What is event delegation and why do you need it here?
Event delegation attaches **one** event listener to a stable parent container (`ulNode` / `#task-ul`) instead of attaching separate listeners to every checkbox and delete button. Inside the listener, `e.target.closest(".row-item")` identifies the row and `e.target.matches(...)` checks whether the user clicked the checkbox or `.rm-btn`. We need it here because `drawList()` clears and rebuilds every `<li>` from scratch whenever tasks are added, toggled, deleted, or filtered—a single listener on `#task-ul` automatically handles all dynamically created items without re-attaching listeners or leaking memory.

### 2. Why is the task data kept in an array instead of reading it back from the page?
Keeping tasks inside the `items` array (`{ id, text, done }`) makes JavaScript the **single source of truth**. Filtering by `all` / `active` / `done`, counting incomplete tasks (`items.filter((it) => !it.done).length`), clearing completed tasks, and saving to storage later are clean array operations. Reading data back from DOM text and checkboxes would be fragile, break whenever filters hide items, and mix presentation with state.

### 3. Why is putting user text into `innerHTML` dangerous?
`innerHTML` invokes the browser's HTML parser, so any untrusted tags, `<script>` blocks, or inline event handlers (like `onerror=...`) submitted by a user are interpreted as executable markup. This enables **Cross-Site Scripting (XSS)** attacks, where malicious scripts can steal data, hijack sessions, or modify the page. Always use `textContent` for user-provided strings.
