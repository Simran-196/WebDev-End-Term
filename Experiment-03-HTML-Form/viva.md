# Experiment 3 — HTML5 Enrollment Form & Validation (Viva Notes)
**Student:** Simran | **Course:** ESC-101L Internet & Web Basics Lab

## Viva Questions & Answers

### 1. How does built-in HTML5 form validation work without JavaScript?
HTML5 provides declarative constraints like `required`, `minlength`, `min`, `max`, `pattern`, and semantic input types (`email`, `tel`, `date`, `number`). When the user clicks submit, the browser checks every rule and blocks submission with a built-in message if anything is invalid.

### 2. What is the difference between `GET` and `POST` in a `<form>`?
`GET` attaches form fields directly onto the URL as query parameters, so it should only be used for bookmarkable lookups. `POST` places the data inside the HTTP request body, keeping private fields like passwords out of the address bar and allowing larger submissions.

### 3. Why should every input have a matching `<label for="...">` and why use `<fieldset>`?
Associating `<label for>` with an input's `id` enlarges the clickable target area and lets screen readers announce the exact purpose of each field. `<fieldset>` with `<legend>` organizes long forms into clear thematic sections.
