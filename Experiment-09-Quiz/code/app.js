const bank = [
    { q: "Which planet is known as the Red Planet?", o: ["Venus", "Mars", "Jupiter", "Mercury"], a: 1 },
    { q: "What is the chemical symbol for Water?", o: ["O2", "CO2", "H2O", "NaCl"], a: 2 },
    { q: "Which gas makes up most of Earth's air?", o: ["Oxygen", "Nitrogen", "Argon", "Hydrogen"], a: 1 },
    { q: "What force keeps planets in orbit?", o: ["Magnetism", "Friction", "Gravity", "Inertia"], a: 2 },
    { q: "How many bones are in an adult human body?", o: ["186", "206", "226", "256"], a: 1 },
    { q: "Which star is closest to Earth?", o: ["Sirius", "Vega", "The Sun", "Polaris"], a: 2 },
    { q: "Boiling point of water at sea level?", o: ["90 C", "100 C", "110 C", "120 C"], a: 1 },
    { q: "Which organ pumps blood through the body?", o: ["Lungs", "Liver", "Heart", "Kidney"], a: 2 }
];

const iconSet = {
    Smiles: [{ e: "😊", n: "smile" }, { e: "🤩", n: "star" }, { e: "🎉", n: "party" }, { e: "✨", n: "sparkle" }],
    Nature: [{ e: "🌸", n: "flower" }, { e: "🌙", n: "moon" }, { e: "🦋", n: "butterfly" }, { e: "🌿", n: "leaf" }],
    Snacks: [{ e: "🍓", n: "berry" }, { e: "🧁", n: "cupcake" }, { e: "🍵", n: "tea" }, { e: "🍫", n: "choco" }]
};

let step = 0;
let pts = 32;
let secs = 15;
let tick = null;
let answered = false;
let group = "Smiles";

let ranks = [
    { name: "Ananya", score: 105 },
    { name: "Simran", score: 94 },
    { name: "Rohan", score: 82 },
    { name: "Diya", score: 68 },
    { name: "Arjun", score: 54 }
];

const el = (s) => document.querySelector(s);

function openView(id) {
    document.querySelectorAll(".view").forEach((v) => v.classList.add("is-hidden"));
    el(id).classList.remove("is-hidden");
}

function nextQuestion() {
    clearInterval(tick);
    answered = false;
    secs = 15;
    const cur = bank[step];
    el("#q-progress").textContent = `Q${step + 1}/${bank.length}`;
    el("#prompt-txt").textContent = cur.q;
    el("#pts-lbl").textContent = "Score: " + pts;
    el("#choices").textContent = "";

    cur.o.forEach((label, i) => {
        const b = document.createElement("button");
        b.className = "choice-btn";
        b.dataset.idx = i;
        b.textContent = `${i + 1}. ${label}`;
        el("#choices").appendChild(b);
    });

    paintClock();
    tick = setInterval(() => {
        secs--;
        paintClock();
        if (secs <= 0) submitChoice(-1);
    }, 1000);
}

function paintClock() {
    el("#clock-lbl").textContent = `Time left: ${secs}s`;
    el("#clock-bar").style.width = (secs / 15) * 100 + "%";
}

function submitChoice(pick) {
    if (answered) return;
    answered = true;
    clearInterval(tick);

    const ans = bank[step].a;
    const btns = document.querySelectorAll(".choice-btn");
    if (pick === ans) {
        pts += 10 + secs;
        btns[pick].classList.add("right");
    } else {
        if (pick >= 0) btns[pick].classList.add("miss");
        btns[ans].classList.add("right");
    }

    el("#pts-lbl").textContent = "Score: " + pts;
    setTimeout(() => {
        step++;
        if (step < bank.length) {
            nextQuestion();
        } else {
            openView("#view-end");
            el("#end-score").textContent = "Final Score: " + pts;
        }
    }, 1000);
}

function paintRanks(me = "Simran") {
    const top = [...ranks].sort((a, b) => b.score - a.score).slice(0, 5);
    el("#rank-list").textContent = "";

    top.forEach((r, i) => {
        const li = document.createElement("li");
        if (r.name === me) li.className = "highlight";
        li.textContent = `${i + 1}. ${r.name} - ${r.score}`;
        el("#rank-list").appendChild(li);
    });
}

function paintPicker() {
    const q = el("#pick-filter").value.trim().toLowerCase();
    const list = q
        ? Object.values(iconSet).flat().filter((x) => x.n.includes(q))
        : iconSet[group];

    el("#pick-list").textContent = "";
    list.forEach((x) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "pick-item";
        b.textContent = x.e;
        b.addEventListener("click", () => {
            el("#nick-inp").value += " " + x.e;
        });
        el("#pick-list").appendChild(b);
    });
}

el("#choices").addEventListener("click", (e) => {
    if (e.target.matches(".choice-btn")) {
        submitChoice(Number(e.target.dataset.idx));
    }
});

document.addEventListener("keydown", (e) => {
    if (!el("#view-play").classList.contains("is-hidden") && ["1", "2", "3", "4"].includes(e.key)) {
        submitChoice(Number(e.key) - 1);
    }
    if (e.key === "Escape") {
        el("#picker-box").classList.add("is-hidden");
    }
});

el("#btn-begin").addEventListener("click", () => {
    step = 0;
    pts = 0;
    openView("#view-play");
    nextQuestion();
});

el("#btn-retry").addEventListener("click", () => {
    step = 0;
    pts = 0;
    openView("#view-play");
    nextQuestion();
});

el("#btn-save").addEventListener("click", () => {
    const nm = el("#nick-inp").value.trim() || "Simran";
    ranks.push({ name: nm, score: pts });
    paintRanks(nm);
});

el("#pick-toggle").addEventListener("click", (e) => {
    e.stopPropagation();
    el("#picker-box").classList.toggle("is-hidden");
});

el(".cat-tabs").addEventListener("click", (e) => {
    if (!e.target.dataset.group) return;
    group = e.target.dataset.group;
    document.querySelectorAll(".cat-tabs button").forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");
    paintPicker();
});

el("#pick-filter").addEventListener("input", paintPicker);

paintRanks();
paintPicker();
nextQuestion();
