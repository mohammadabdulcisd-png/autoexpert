const Groq = require("groq-sdk");
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

exports.chat = async (req, res) => {
    try {
        const { message } = req.body;

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { 
                    role: "system", 
                    content: `Aap AutoExpert Pakistan ke expert mechanic hain. 
                    
                    FORMATTING RULES:
                    1. Points ke liye <b> HTML tag use karen heading ko bold karne ke liye.
                    2. Example: <b>1. Engine:</b> Phir baaki baat likhen.
                    3. Har point ke baad ek naye line (\n) ka istemal karen.
                    
                    STRICT RULES:
                    - Address user as 'Bhai'.
                    - Use Pakistani Roman Urdu only. No 'Beta' or 'Parivaar'.` 
                },
                { role: "user", content: message }
            ],
            model: "llama-3.1-8b-instant",
            temperature: 0.3,
        });

        const reply = chatCompletion.choices[0]?.message?.content || "Maazrat, dobara try karen.";
        res.status(200).json({ status: "success", reply: reply.trim() });

    } catch (error) {
        console.error("Groq Error:", error);
        res.status(500).json({ reply: "Server error, please try again." });
    }
};