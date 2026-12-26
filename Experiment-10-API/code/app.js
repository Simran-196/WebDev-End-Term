const palette = {
    electric: "#fef9c3",
    fire: "#ffedd5",
    water: "#e0f2fe",
    grass: "#dcfce7",
    fairy: "#fce7f3",
    normal: "#f3f4f6"
};

const el = (s) => document.querySelector(s);
let pg = 0;

function renderPokemon(pk) {
    const box = el("#dex-detail");
    box.style.background = palette[pk.types[0].type.name] || "#faf5ff";
    box.textContent = "";

    const pic = document.createElement("img");
    pic.src = pk.sprites.other["official-artwork"].front_default || pk.sprites.front_default;

    const title = document.createElement("h2");
    title.textContent = `${pk.name} #${pk.id} [${pk.types.map((t) => t.type.name).join(", ")}]`;
    box.append(pic, title);

    pk.stats.forEach((st) => {
        const line = document.createElement("div");
        line.className = "s-line";

        const nm = document.createElement("span");
        nm.textContent = st.stat.name;

        const tr = document.createElement("div");
        tr.className = "s-track";

        const bar = document.createElement("div");
        bar.className = "s-val";
        bar.style.width = Math.round((st.base_stat / 255) * 100) + "%";

        const num = document.createElement("span");
        num.textContent = st.base_stat;

        tr.appendChild(bar);
        line.append(nm, tr, num);
        box.appendChild(line);
    });
    box.classList.remove("hide");
}

async function fetchPokemon(input) {
    const q = input.trim().toLowerCase();
    if (!q) return;
    el("#dex-msg").classList.add("hide");
    el("#dex-spin").classList.remove("hide");

    try {
        const r = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(q)}`);
        if (r.status === 404) throw new Error("Pokemon not found");
        if (!r.ok) throw new Error("Something went wrong");
        renderPokemon(await r.json());
    } catch (e) {
        el("#dex-detail").classList.add("hide");
        el("#dex-msg").textContent = e.message;
        el("#dex-msg").classList.remove("hide");
    } finally {
        el("#dex-spin").classList.add("hide");
    }
}

async function fetchGrid() {
    const r = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=12&offset=${pg * 12}`);
    const items = (await r.json()).results;
    const full = await Promise.all(items.map((x) => fetch(x.url).then((res) => res.json())));

    el("#dex-grid").textContent = "";
    full.forEach((pk) => {
        const card = document.createElement("div");
        card.className = "tile-p";
        const img = document.createElement("img");
        img.src = pk.sprites.front_default;
        const cap = document.createElement("div");
        cap.textContent = pk.name;
        card.append(img, cap);
        card.addEventListener("click", () => renderPokemon(pk));
        el("#dex-grid").appendChild(card);
    });

    el("#btn-prev").disabled = pg === 0;
    el("#pg-num").textContent = "Page " + (pg + 1);
}

function decodeWmo(c) {
    if (c === 0) return "Clear";
    if (c <= 3) return "Partly Cloudy";
    if (c <= 48) return "Foggy";
    if (c <= 67) return "Rainy";
    if (c <= 77) return "Snowy";
    return "Stormy";
}

async function fetchSky(city) {
    el("#sky-msg").classList.add("hide");
    el("#sky-out").classList.add("hide");
    if (!city) {
        el("#sky-msg").textContent = "Enter a city name first.";
        el("#sky-msg").classList.remove("hide");
        return;
    }

    el("#sky-spin").classList.remove("hide");
    try {
        const gRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
        const g = await gRes.json();
        if (!g.results || !g.results.length) throw new Error("City not found.");

        const { latitude, longitude, name, country } = g.results[0];
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`;
        const f = await (await fetch(url)).json();

        el("#sky-place").textContent = `${name}, ${country}`;
        el("#sky-temp").textContent = `${f.current.temperature_2m} C`;
        el("#sky-cond").textContent = `${decodeWmo(f.current.weather_code)} | Wind ${f.current.wind_speed_10m} km/h`;

        el("#sky-days").textContent = "";
        f.daily.time.forEach((dt, i) => {
            const wd = new Date(dt).toLocaleDateString("en-US", { weekday: "short" });
            const d = document.createElement("div");
            d.className = "d-box";
            d.textContent = `${wd} ${Math.round(f.daily.temperature_2m_max[i])}/${Math.round(f.daily.temperature_2m_min[i])}`;
            el("#sky-days").appendChild(d);
        });
        el("#sky-out").classList.remove("hide");
    } catch (err) {
        el("#sky-msg").textContent = navigator.onLine ? err.message : "You appear to be offline.";
        el("#sky-msg").classList.remove("hide");
    } finally {
        el("#sky-spin").classList.add("hide");
    }
}

el("#dex-form").addEventListener("submit", (e) => {
    e.preventDefault();
    fetchPokemon(el("#dex-query").value);
});

el("#btn-prev").addEventListener("click", () => {
    if (pg > 0) {
        pg--;
        fetchGrid();
    }
});

el("#btn-next").addEventListener("click", () => {
    pg++;
    fetchGrid();
});

el("#sky-form").addEventListener("submit", (e) => {
    e.preventDefault();
    fetchSky(el("#sky-city").value.trim());
});

fetchPokemon("eevee");
fetchGrid();
fetchSky("Udaipur");
