# Experiment 1 — Git & GitHub (Viva Notes)
**Student:** Simran | **Course:** ESC-101L Internet & Web Basics Lab

## Viva Questions & Answers

### 1. What is the difference between Git and GitHub?
Git is the local version control software on my machine that records project history, lets me revert mistakes, and works completely offline. GitHub is an online service that hosts Git repositories in the cloud so projects can be backed up, shared, reviewed, and deployed.

### 2. Why do we run `git add` before `git commit`?
`git add` places chosen files into the staging area so I can review and group related edits together. `git commit` then saves that staged snapshot permanently into Git's history log.

### 3. What does `git push -u origin main` do?
It sends my local `main` branch commits up to the remote GitHub repository (`origin`) and remembers that pairing (`-u`) so later uploads can be done with a short `git push`.
