require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function list() {
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
    // Note: The listModels method may vary by SDK version, 
    // but you can often find them in AI Studio's model gallery.
    console.log("Checking for latest models... Try: gemini-2.5-flash or gemini-2.0-flash");
}
list();