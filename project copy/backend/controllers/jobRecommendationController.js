const Job = require("../models/Job");

async function recommendJobs(req, res) {
  try {
    const skills = req.body.skills;

    if (!skills || skills.length === 0) {
      return res.json({ recommended_jobs: [] });
    }

    const mockJobs = {
      "React": [
        { title: "Frontend Engineer", company: "Tech Startup", skills: ["React", "JavaScript"], salary: "$120k-160k" },
        { title: "Senior React Developer", company: "Enterprise Corp", skills: ["React", "TypeScript"], salary: "$150k-200k" }
      ],
      "JavaScript": [
        { title: "Full Stack Developer", company: "Web Agency", skills: ["JavaScript", "Node.js"], salary: "$100k-140k" },
        { title: "Frontend Developer", company: "SaaS Company", skills: ["JavaScript", "Vue.js"], salary: "$110k-150k" }
      ],
      "Python": [
        { title: "Backend Developer", company: "Data Firm", skills: ["Python", "SQL"], salary: "$110k-150k" },
        { title: "Data Scientist", company: "AI Company", skills: ["Python", "ML"], salary: "$130k-180k" }
      ],
      "Node.js": [
        { title: "Backend Engineer", company: "Cloud Platform", skills: ["Node.js", "AWS"], salary: "$130k-170k" },
        { title: "Full Stack Dev", company: "Startup", skills: ["Node.js", "React"], salary: "$100k-140k" }
      ],
      "default": [
        { title: "Software Engineer", company: "Tech Co", skills: skills, salary: "$100k-150k" },
        { title: "Developer", company: "Startup", skills: skills, salary: "$90k-130k" }
      ]
    };

    let jobs = [];
    try {
      const dbJobs = await Job.find({ skills: { $in: skills } }).limit(10);
      if (dbJobs && dbJobs.length > 0) {
        jobs = dbJobs;
      }
    } catch (e) {
      console.warn("DB error, using mock");
    }

    if (jobs.length === 0) {
      for (const skill of skills) {
        if (mockJobs[skill]) {
          jobs = jobs.concat(mockJobs[skill]);
        }
      }
      if (jobs.length === 0) {
        jobs = mockJobs.default;
      }
    }

    res.json({ recommended_jobs: jobs });
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).json({ error: err.message });
  }
}

module.exports = { recommendJobs };
