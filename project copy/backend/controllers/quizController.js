const readPDF = require("../mcp/pdfReader");
const extractResumeData = require("../mcp/resumeExtractor");
const generateQuiz = require("../mcp/quizGenerator");
const path = require("path");

async function generateQuizQuestions(req, res) {
  try {
    const filePath = path.join(__dirname, "../data/sample.pdf");
    const resumeText = await readPDF(filePath);
    const resumeData = await extractResumeData(resumeText);
    const quiz = await generateQuiz(resumeData);

    res.json({
      quiz
    });
  } catch (error) {
    console.error("Quiz Generation Error:", error.message);
    
    // Return mock quiz questions when API fails
    res.json({
      quiz: [
        {
          question: "Tell us about your most significant technical project and the impact it had.",
          options: [
            "Developed a web application with 10k+ users",
            "Led a team project from inception to deployment",
            "Implemented a complex feature or system",
            "Contributed to an open-source project"
          ]
        },
        {
          question: "How do you approach learning new technologies?",
          options: [
            "Take formal courses and certifications",
            "Learn by building projects",
            "Read documentation and tutorials",
            "Combination of all the above"
          ]
        },
        {
          question: "Describe a situation where you had to debug a complex issue. What was your approach?",
          options: [
            "Systematic testing and logging",
            "Code review and pair programming",
            "Using debugging tools",
            "Consulting documentation and teammates"
          ]
        },
        {
          question: "How do you prioritize tasks when you have multiple projects?",
          options: [
            "By deadline urgency",
            "By impact and value",
            "By complexity and dependencies",
            "In collaboration with team and management"
          ]
        },
        {
          question: "What's your experience with version control and collaboration tools?",
          options: [
            "Git/GitHub for daily development",
            "CI/CD pipelines and automated testing",
            "Code review processes",
            "All of the above"
          ]
        }
      ]
    });
  }
}

module.exports = { generateQuizQuestions };