require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function discover() {
    console.log("🔍 Querying Google AI for available models...");
    try {
        // We use the basic fetch-style call to see everything
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GOOGLE_API_KEY}`);
        const data = await response.json();
        
        if (data.error) {
            console.error("❌ API Error:", data.error.message);
            return;
        }

        console.log("\n✅ YOUR KEY HAS ACCESS TO:");
        data.models.forEach(m => {
            // We look for models that support "generateContent"
            if (m.supportedGenerationMethods.includes("generateContent")) {
                console.log(`- ${m.name.replace('models/', '')}`);
            }
        });
        console.log("\nCopy one of these exactly into your agent.js!");
    } catch (e) {
        console.error("❌ Connection failed:", e.message);
    }
}
discover();