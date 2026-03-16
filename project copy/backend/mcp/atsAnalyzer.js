const askGemini = require("./geminiService");

async function analyzeATS(resumeText) {

const prompt = `
You are an ATS (Applicant Tracking System) analyzer.

Analyze this resume and give:

1. ATS Score (out of 100)
2. Missing keywords
3. Resume improvement suggestions

Resume:
${resumeText}

Return in this format:

ATS Score:
Missing Keywords:
Suggestions:
`;

const result = await askGemini(prompt, resumeText);

return result;

}

module.exports = analyzeATS;