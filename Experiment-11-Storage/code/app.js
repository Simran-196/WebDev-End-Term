const K_TASKS = "simran-tasks:v1";
const K_SCORES = "simran-scores:v1";
const K_USER = "simran-player:v1";
const K_MODE = "simran-mode:v1";
const FRESH_MS = 10 * 60 * 1000;

function readStore(key, def = []) {
    try {
        const txt = localStorage.getItem(key);
        return txt ? JSON.parse(txt) : def;
    } catch (e) {
        console.warn("Bad JSON in", key, e);
        return def;
    }
}

function writeStore(key, val) {
    try {
        localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
        console.warn("Could not save to storage:", e);
    }
}

const el = (s) => document.querySelector(s);

el("#mode-btn").addEventListener("click", () => {
    const m = document.documentElement.dataset.mode === "dark" ? "light" : "dark";
    document.documentElement.dataset.mode = m;
    localStorage.setItem(K_MODE, m);
});

let tasks = readStore(K_TASKS, [
    { id: 1, text: "Verify JSON persistence", done: true },
    { id: 2, text: "Test theme switch reload", done: false }
]);

function drawTasks() {
    el("#t-list").textContent = "";
    tasks.forEach((item) => {
        const li = document.createElement("li");
        if (item.done) li.className = "struck";
        li.textContent = item.text;
        li.addEventListener("click", () => {
            item.done = !item.done;
            writeStore(K_TASKS, tasks);
            drawTasks();
        });
        el("#t-list").appendChild(li);
    });
}

el("#t-form").addEventListener("submit", (e) => {
    e.preventDefault();
    tasks.push({ id: Date.now(), text: el("#t-inp").value.trim(), done: false });
    el("#t-inp").value = "";
    writeStore(K_TASKS, tasks);
    drawTasks();
});

window.addEventListener("storage", (e) => {
    if (e.key === K_TASKS) {
        tasks = readStore(K_TASKS, []);
        drawTasks();
    }
});

drawTasks();

let board = readStore(K_SCORES, [
    { name: "Simran", score: 128 },
    { name: "Ananya", score: 112 },
    { name: "Diya", score: 89 }
]);

el("#s-name").value = localStorage.getItem(K_USER) || "Simran";

function drawBoard() {
    el("#s-list").textContent = "";
    [...board].sort((a, b) => b.score - a.score).slice(0, 5).forEach((row) => {
        const li = document.createElement("li");
        li.textContent = `${row.name} - ${row.score}`;
        el("#s-list").appendChild(li);
    });
}

el("#s-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nm = el("#s-name").value.trim();
    localStorage.setItem(K_USER, nm);
    board.push({ name: nm, score: Number(el("#s-val").value) });
    writeStore(K_SCORES, board);
    drawBoard();
});

el("#s-reset").addEventListener("click", () => {
    if (!confirm("Clear saved leaderboard?")) return;
    board = [];
    localStorage.removeItem(K_SCORES);
    drawBoard();
});

drawBoard();

let hits = 0;

async function checkCity(city) {
    const key = "simran-sky:" + city.toLowerCase();
    const cached = readStore(key, null);

    if (cached && Date.now() - cached.savedAt < FRESH_MS) {
        hits++;
        el("#c-out").textContent = `${cached.text} (cached)`;
        el("#c-count").textContent = `Saved network calls: ${hits}`;
        return;
    }

    const geo = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`)).json();
    if (!geo.results || !geo.results.length) {
        el("#c-out").textContent = "City not found";
        return;
    }

    const { latitude, longitude, name } = geo.results[0];
    const wx = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`)).json();
    const text = `${name}: ${wx.current.temperature_2m} C`;
    writeStore(key, { text, savedAt: Date.now() });
    el("#c-out").textContent = text + " (live)";
}

el("#c-form").addEventListener("submit", (e) => {
    e.preventDefault();
    checkCity(el("#c-city").value.trim());
});

checkCity("Udaipur");
