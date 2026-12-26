export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "POST requests only" });
    }

    const { message } = req.body || {};
    if (!message || typeof message !== "string" || !message.trim()) {
        return res.status(400).json({ error: "Empty message" });
    }

    if (message.length > 500) {
        return res.status(400).json({ error: "Message too long (max 500 chars)" });
    }

    const secret = process.env.LLM_API_KEY;
    if (!secret) {
        return res.status(500).json({ error: "Missing server API key" });
    }

    try {
        const r = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${secret}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                max_tokens: 120,
                messages: [
                    {
                        role: "system",
                        content: "You are a helpful study planner assistant for Simran's app. Answer in under 3 sentences."
                    },
                    {
                        role: "user",
                        content: message.trim()
                    }
                ]
            })
        });

        if (!r.ok) {
            return res.status(502).json({ error: "Upstream AI error" });
        }

        const json = await r.json();
        return res.status(200).json({ reply: json.choices[0].message.content });
    } catch {
        return res.status(500).json({ error: "Unable to complete request" });
    }
}
