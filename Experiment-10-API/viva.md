# Experiment 10 (Practical 7) — PokeAPI & Open-Meteo REST API Explorer (Viva Notes)
**Student:** Simran | **Project:** Simran PokeDex & Weather Explorer

## Step 0: API Exploration & JSON Fields
Tested live endpoints and recorded actual HTTP responses:

| Endpoint | Status | Uncompressed Size | Measured Time |
|---|---|---|---|
| `https://pokeapi.co/api/v2/pokemon/pikachu` | `200` | `350,806 bytes` (~342.6 KB) | `292 ms` |
| `https://geocoding-api.open-meteo.com/v1/search?name=Jaipur&count=1` | `200` | `378 bytes` | `689 ms` |
| `https://api.open-meteo.com/v1/forecast?latitude=26.92&longitude=75.79&current=temperature_2m,wind_speed_10m,weather_code` | `200` | `412 bytes` | `753 ms` |

JSON fields used in `code/app.js`:
- **PokeAPI (`fetchPokemon` & `fetchGrid`):** `name`, `id`, `types[i].type.name`, `sprites.other["official-artwork"].front_default`, `sprites.front_default`, `stats[i].stat.name`, `stats[i].base_stat`, and pagination list `results[i].url`.
- **Open-Meteo Geocoding:** `results[0].latitude`, `longitude`, `name`, `country`.
- **Open-Meteo Forecast:** `current.temperature_2m`, `current.wind_speed_10m`, `current.weather_code`, plus `daily.time`, `daily.temperature_2m_max`, `daily.temperature_2m_min`.

## Parallel vs. Sequential Timing Evidence (12 Pokémon)
Measured against `https://pokeapi.co/api/v2/pokemon?limit=12&offset=0`:
- **Parallel (`Promise.all` — used in `fetchGrid()`):** **`333 ms`**
- **Sequential (`for ... await` one at a time):** **`619 ms`** (~**1.86× slower**, even with warm keep-alive connections)

**Explanation:** Sequential fetching forms a waterfall where request #2 cannot start until request #1 finishes. `Promise.all()` fires all 12 `fetch()` requests concurrently so total wait time is roughly limited by the slowest single request instead of the sum of all 12.

## Viva Questions & Answers

### 1. What does `await` do, and why must the function be marked `async`?
`await` pauses execution *inside that specific function* until a Promise settles and unwraps its resolved value (for example, turning `fetch(...)` into a `Response` and `r.json()` into a parsed JavaScript object), while the rest of the page stays responsive. JavaScript requires the enclosing function to be marked `async` so the engine knows it handles asynchronous Promises and always returns a Promise itself.

### 2. Why do you need to check `response.ok`?
`fetch()` only rejects its Promise on **network failures** (such as being offline or DNS errors). If the server responds with an HTTP error like **`404 Not Found`** (a misspelled Pokémon) or **`500 Internal Server Error`**, `fetch()` still resolves successfully. Checking `if (r.status === 404)` and `if (!r.ok)` in `fetchPokemon()` catches bad HTTP status codes before calling `r.json()` and displays a clear error message instead of crashing.

### 3. What is the Network tab showing you?
DevTools → Network records every HTTP request and response made by the page: the exact **URL/endpoint**, **HTTP method**, **status code** (`200`, `404`, `500`), **response size**, **timing waterfall** (showing parallel overlap vs. sequential delays), **headers**, and the **returned JSON payload**. It lets you verify whether a bug is in your request URL, the server response, or your UI rendering code.
