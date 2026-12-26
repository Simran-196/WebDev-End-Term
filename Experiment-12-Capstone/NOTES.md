# Experiment 12 (Practical 9) — Deployment & Serverless LLM Widget (Viva Notes)
**Student:** Simran | **Project:** Looma AI Capstone

## Deployment Note
Whenever I push a new commit to GitHub, the connected hosting provider automatically pulls the latest branch, rebuilds the static site and serverless `/api/chat` route, and updates the live public link within a minute.

## Viva Questions & Answers

### 1. What is a serverless function, and why use one instead of calling the AI service directly from the browser?
A serverless function is a lightweight backend handler hosted in the cloud that runs automatically on each HTTP request. Routing chat messages through `/api/chat` keeps our private API key hidden on the server instead of exposing it in client-side code, while also enforcing input length checks and safe error handling.

### 2. What is an environment variable and why do we use one for secrets?
An environment variable stores sensitive configuration (like `AI_API_KEY`) outside the codebase inside the hosting dashboard. This keeps secret keys out of Git commits and public GitHub repositories.

### 3. What is a system prompt?
A system prompt is the developer-defined instruction sent to the LLM before the user's message to guide its role, tone, and response rules—such as staying focused on the app's tasks and keeping answers brief.

### 4. How does your site update when you push to GitHub?
Through continuous deployment: pushing to the linked GitHub branch fires a webhook to the hosting service, which automatically rebuilds and publishes the updated frontend and serverless function to the live URL.
