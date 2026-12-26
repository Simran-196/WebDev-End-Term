# Experiment 10 (Practical 7) — Public REST APIs (PokeAPI & Open-Meteo) (Viva Notes)
**Student:** Simran | **Project:** Simran PokeDex & Weather Explorer

## JSON Fields & Parallel Timing Notes
- **PokeAPI fields used:** `name`, `id`, `types`, `sprites.other["official-artwork"].front_default`, `sprites.front_default`, and `stats` (`stat.name`, `base_stat`).
- **Open-Meteo fields used:** Geocoding (`latitude`, `longitude`, `name`, `country`) and Forecast (`current.temperature_2m`, `wind_speed_10m`, `weather_code`, plus `daily.time`, `temperature_2m_max`, `temperature_2m_min`).
- **Parallel vs. Sequential Fetching:** Fetching 12 Pokémon one after another waits for each request to finish before starting the next (slow waterfall). Wrapping all 12 `fetch()` calls in `Promise.all()` runs them simultaneously, cutting total load time dramatically.

## Viva Questions & Answers

### 1. What does `await` do, and why must the function be marked `async`?
`await` suspends that function until a Promise finishes and unwraps its resolved value, while letting the rest of the page stay responsive. Marking the function `async` is required by JavaScript syntax so the runtime manages the Promise lifecycle properly.

### 2. Why do you need to check `response.ok`?
`fetch()` still resolves successfully when a server replies with `404` or `500`—it only rejects on network loss. Checking `response.ok` lets us detect failed HTTP status codes and display a friendly error message before parsing JSON.

### 3. What is the Network tab showing you?
It logs every request and response made by the browser, including endpoint URLs, HTTP status codes, transfer sizes, timing waterfalls, and the returned JSON payloads—making it essential for debugging APIs.
