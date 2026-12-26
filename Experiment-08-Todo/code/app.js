let items = [
    { id: 101, text: "Complete CSS Grid practical", done: true },
    { id: 102, text: "Test XSS input safety", done: false },
    { id: 103, text: "Arrange sticky notes board", done: false }
];

let activeView = "all";
const ulNode = document.querySelector("#task-ul");
const countNode = document.querySelector("#left-count");

function drawList() {
    ulNode.textContent = "";
    const filtered = items.filter((it) => {
        if (activeView === "done") return it.done;
        if (activeView === "active") return !it.done;
        return true;
    });

    filtered.forEach((it) => {
        const li = document.createElement("li");
        li.className = "row-item" + (it.done ? " completed" : "");
        li.dataset.id = it.id;

        const box = document.createElement("input");
        box.type = "checkbox";
        box.checked = it.done;

        const label = document.createElement("span");
        label.textContent = it.text;

        const rm = document.createElement("button");
        rm.className = "rm-btn";
        rm.textContent = "X";

        li.append(box, label, rm);
        ulNode.appendChild(li);
    });

    const open = items.filter((it) => !it.done).length;
    countNode.textContent = open + " tasks left";
}

document.querySelector("#entry-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const field = document.querySelector("#entry-text");
    const val = field.value.trim();
    if (!val) return;
    items.push({ id: Date.now(), text: val, done: false });
    field.value = "";
    drawList();
});

ulNode.addEventListener("click", (e) => {
    const row = e.target.closest(".row-item");
    if (!row) return;
    const id = Number(row.dataset.id);

    if (e.target.matches('input[type="checkbox"]')) {
        items = items.map((it) => (it.id === id ? { ...it, done: !it.done } : it));
    } else if (e.target.matches(".rm-btn")) {
        items = items.filter((it) => it.id !== id);
    }
    drawList();
});

document.querySelector(".tab-bar").addEventListener("click", (e) => {
    if (!e.target.matches(".tab-btn")) return;
    activeView = e.target.dataset.view;
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("is-on"));
    e.target.classList.add("is-on");
    drawList();
});

document.querySelector("#purge-done").addEventListener("click", () => {
    items = items.filter((it) => !it.done);
    drawList();
});

drawList();

const cork = document.querySelector("#corkboard");
const shades = ["#fde68a", "#fbcfe8", "#bae6fd", "#bbf7d0", "#ddd6fe"];
let zTop = 1;
let dragCard = null;
let dx = 0;
let dy = 0;

function spawnSticky(initial = "Type note here", x = 30, y = 30) {
    const card = document.createElement("div");
    card.className = "sticky";
    card.style.background = shades[zTop % shades.length];
    card.style.transform = `rotate(${(Math.random() * 6 - 3).toFixed(1)}deg)`;
    card.style.left = x + "px";
    card.style.top = y + "px";
    card.style.zIndex = ++zTop;

    const closeBtn = document.createElement("button");
    closeBtn.className = "close-x";
    closeBtn.textContent = "X";
    closeBtn.addEventListener("click", () => card.remove());

    const txt = document.createElement("div");
    txt.className = "sticky-text";
    txt.contentEditable = "true";
    txt.textContent = initial;

    card.addEventListener("mousedown", (e) => {
        card.style.zIndex = ++zTop;
        if (e.target === txt || e.target === closeBtn) return;
        dragCard = card;
        dx = e.clientX - card.offsetLeft;
        dy = e.clientY - card.offsetTop;
    });

    card.append(closeBtn, txt);
    cork.appendChild(card);
}

document.addEventListener("mousemove", (e) => {
    if (!dragCard) return;
    dragCard.style.left = e.clientX - dx + "px";
    dragCard.style.top = e.clientY - dy + "px";
});

document.addEventListener("mouseup", () => {
    dragCard = null;
});

document.querySelector("#new-sticky").addEventListener("click", () => {
    spawnSticky("New corkboard note", 50 + zTop * 25, 40 + zTop * 15);
});

spawnSticky("Print Experiment 8 code", 40, 35);
spawnSticky("Revise JS event delegation", 260, 65);
spawnSticky("Check sticky drag", 480, 40);
