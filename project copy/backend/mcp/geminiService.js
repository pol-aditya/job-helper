const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI("AIzaSyBR6DQ4R2kLy6ZwM3rhHtHiPSui_Z36DMM");

async function askGemini(question, documentText) {

    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash"
    });

    const prompt = `
You are a job assistant AI.

Answer the user's question using the document below.

Document:
${documentText}

Question:
${question}

Give a short answer.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;

    return response.text();
}

module.exports = askGemini;