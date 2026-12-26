const LOG_KEY = "simran-chat:v1";
const el = (s) => document.querySelector(s);

let goals = JSON.parse(localStorage.getItem("simran-p9-goals:v1") || "null") || [
    "Push capstone repo to GitHub",
    "Configure LLM_API_KEY on Netlify",
    "Review responsive phone layout"
];

let convo = JSON.parse(localStorage.getItem(LOG_KEY) || "null") || [
    { who: "me", text: "What should I finish first for my study goals?" },
    { who: "ai", text: "Push your repository and set the environment variable first, then verify the live mobile layout." }
];

function drawGoals() {
    el("#plan-list").textContent = "";
    goals.forEach((g) => {
        const li = document.createElement("li");
        li.textContent = g;
        el("#plan-list").appendChild(li);
    });
}

el("#plan-form").addEventListener("submit", (e) => {
    e.preventDefault();
    goals.push(el("#plan-inp").value.trim());
    el("#plan-inp").value = "";
    localStorage.setItem("simran-p9-goals:v1", JSON.stringify(goals));
    drawGoals();
});

drawGoals();

function pushMsg(who, text) {
    const b = document.createElement("div");
    b.className = "bubble " + who;
    b.textContent = text;
    el("#bot-log").appendChild(b);
    el("#bot-log").scrollTop = el("#bot-log").scrollHeight;
    return b;
}

convo.forEach((m) => pushMsg(m.who, m.text));

el("#bot-open").addEventListener("click", () => {
    el("#bot-box").classList.toggle("is-hidden");
});

el("#bot-clear").addEventListener("click", () => {
    convo = [];
    localStorage.removeItem(LOG_KEY);
    el("#bot-log").textContent = "";
});

el("#bot-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = el("#bot-input").value.trim();
    if (!q) return;

    el("#bot-input").value = "";
    pushMsg("me", q);
    convo.push({ who: "me", text: q });

    const btn = el("#bot-send");
    btn.disabled = true;
    const wait = pushMsg("ai", "typing...");

    try {
        const res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: q, goals })
        });
        const out = await res.json();
        const ans = res.ok ? out.reply : (out.error || "Service unavailable.");
        wait.textContent = ans;
        convo.push({ who: "ai", text: ans });
        localStorage.setItem(LOG_KEY, JSON.stringify(convo));
    } catch {
        wait.textContent = "Network error. Please try again.";
    } finally {
        btn.disabled = false;
    }
});
