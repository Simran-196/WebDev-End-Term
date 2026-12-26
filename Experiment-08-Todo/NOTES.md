# Experiment 8 (Practical 5) — JavaScript DOM To-Do & Sticky Notes (Viva Notes)
**Student:** Simran | **Project:** Simran Tasks & Pastel Sticky Board

## Security Check (XSS Prevention)
Entering `<img src=x onerror=alert(1)>` into a form and rendering it with `innerHTML` allows the browser to execute the injected `onerror` JavaScript (Cross-Site Scripting). Creating nodes with `document.createElement()` and writing user text to `textContent` ensures the browser treats the input strictly as harmless characters.

## Viva Questions & Answers

### 1. What is event delegation and why do you need it here?
Event delegation places one event listener on a parent container (`#todo-list`) rather than attaching listeners to each individual task item. Since tasks are added, filtered, and re-rendered dynamically, a single parent listener handles every new checkbox and delete button automatically.

### 2. Why is the task data kept in an array instead of reading it back from the page?
Storing tasks in a JavaScript array gives the app one clean source of truth. Filtering by All/Active/Done, counting remaining tasks, and re-rendering the UI become simple array operations rather than fragile DOM scraping.

### 3. Why is putting user text into `innerHTML` dangerous?
`innerHTML` interprets strings as executable HTML markup, opening the site to XSS attacks if someone submits malicious tags or event attributes. `textContent` renders plain text safely without parsing HTML.
