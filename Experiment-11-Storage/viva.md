# Experiment 11 (Practical 8) — LocalStorage Persistent App Suite (Viva Notes)
**Student:** Simran | **Project:** Simran LocalStorage Suite

Keys used in `code/app.js`: `simran-tasks:v1`, `simran-scores:v1`, `simran-player:v1`, `simran-mode:v1`, and `simran-sky:<city>`.

## Warm-Up Observation
- **Storing a number:** Calling `localStorage.setItem("num", 42)` and reading it back with `localStorage.getItem("num")` returns `"42"` with `typeof === "string"` (not `"number"`).
- **Storing an object directly:** Calling `localStorage.setItem("obj", { a: 1 })` and reading it back returns **`"[object Object]"`** (a string). Because `localStorage` only stores string values, JavaScript implicitly calls `.toString()` on the object, losing all of its properties unless you serialize it with `JSON.stringify()` first.

## Two-Tab Sync (`storage` Event)
When a task changes in Tab A, `writeStore(K_TASKS, tasks)` updates `localStorage`, and Tab B's `window.addEventListener("storage", ...)` fires to reload and redraw its task list. The browser **deliberately does not fire the `storage` event in the same tab that made the change**, because that tab already knows it changed the data and updates its own DOM directly (`drawTasks()`). Firing the event only in *other* tabs on the same origin prevents redundant work and infinite update loops.

## Discussion Table

| Question | Answer |
|---|---|
| About how much can one site store? | Roughly **5 MB** per origin in most browsers. |
| What type of data can be stored directly? | **Strings only** (key-value text pairs). Objects and arrays must be converted with `JSON.stringify()` and restored with `JSON.parse()`. |
| How long does the data last? | **Persistently** until explicitly removed by the app (`removeItem` / `clear`) or cleared in browser settings—it survives page reloads, closed tabs, and browser restarts. |
| Is it synchronous or asynchronous, and why does that matter? | **Synchronous.** Reading or writing large values blocks JavaScript's main thread and can briefly freeze rendering or user input. |
| Is it safe for passwords or login tokens? Why or why not? | **No.** Any JavaScript running on the same origin can read `localStorage`, so a single XSS vulnerability would expose passwords or tokens immediately. |
| How is `sessionStorage` different? | `sessionStorage` uses the same string API, but data lives only for the lifetime of a **single browser tab** and is cleared as soon as that tab closes (it is not shared across tabs). |

## Viva Questions & Answers

### 1. Why do you need `JSON.stringify` before saving an array?
`localStorage` can only store plain strings. Without `JSON.stringify()`, an array is flattened using `.toString()` into comma-separated text (and an array of objects turns into `"[object Object],[object Object]"`), destroying structure and types. `JSON.stringify()` converts the array into valid JSON text so `JSON.parse()` can reconstruct it cleanly later.

### 2. Why is `try/catch` around `JSON.parse` important?
If saved text is corrupted, truncated, or edited manually in DevTools to invalid JSON, `JSON.parse()` throws a `SyntaxError` that crashes the script and breaks the app on startup. Wrapping `JSON.parse()` inside `try/catch` (as in `readStore()` in `code/app.js`) logs a warning and safely falls back to the default value (`def`) instead of crashing.

### 3. Why is `localStorage` not suitable for a login token?
Everything inside `localStorage` is readable by **any** script executing on the page—including injected third-party scripts or XSS payloads. If an attacker runs script on the site, they can immediately read and exfiltrate the token. Login session tokens belong in **`HttpOnly`, `Secure`, `SameSite` cookies**, which browser JavaScript cannot read directly.
