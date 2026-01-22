require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function ping() {
    console.log("🧠 Pinging Gemini with the new API key...");
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
    
    // We'll try the two most likely IDs for a new 2026 project
    const models = ["gemini-2.0-flash", "gemini-1.5-flash-latest"];
    
    for (const m of models) {
        try {
            const model = genAI.getGenerativeModel({ model: m });
            const result = await model.generateContent("Hello! Are you online?");
            console.log(`✅ Success with: ${m}`);
            console.log(`🤖 Response: ${result.response.text().substring(0, 30)}...`);
            return; // Stop if we find a working one
        } catch (e) {
            console.log(`❌ ${m} failed: ${e.message.substring(0, 50)}`);
        }
    }
}
ping();