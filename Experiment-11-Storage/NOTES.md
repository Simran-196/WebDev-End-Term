# Experiment 11 (Practical 8) — Persistent Storage with localStorage (Viva Notes)
**Student:** Simran | **Project:** Simran LocalStorage Suite

## Warm-Up & Cross-Tab Sync Notes
- **String storage:** Reading from `localStorage` always returns a string. Saving an unserialized object stores `"[object Object]"` because `setItem()` coerces values to strings.
- **Two-tab `storage` event:** The browser fires the `storage` event only in *other* tabs on the same origin so they can sync up; the tab that made the change already updated its own state directly.

## Discussion Table

| Question | Answer |
|---|---|
| About how much can one site store? | Roughly 5 MB per origin in most browsers. |
| What type of data can be stored directly? | Strings only (key-value text pairs). |
| How long does the data last? | Until explicitly removed by the app or cleared in browser settings—it survives tab closes and restarts. |
| Is it synchronous or asynchronous, and why does that matter? | Synchronous; heavy operations run on the main thread and can briefly block rendering. |
| Is it safe for passwords or login tokens? Why or why not? | No—any script on the page can read `localStorage`, making stored credentials vulnerable to XSS attacks. |
| How is `sessionStorage` different? | `sessionStorage` lives only for the duration of one browser tab and disappears once that tab is closed. |

## Viva Questions & Answers

### 1. Why do you need `JSON.stringify` before saving an array?
Because `localStorage` only accepts strings. `JSON.stringify()` converts arrays and objects into valid JSON text that can later be restored with `JSON.parse()`.

### 2. Why is `try/catch` around `JSON.parse` important?
Corrupted or malformed text in storage makes `JSON.parse()` throw an exception. Catching that error prevents the page from crashing and lets the app recover with clean default data.

### 3. Why is `localStorage` not suitable for a login token?
Any JavaScript running on the site can access `localStorage`, so an XSS attack could steal the token immediately. Authentication tokens should be stored in `HttpOnly`, `Secure` cookies instead.
