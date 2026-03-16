const Resume = require("../models/Resume");

async function uploadResume(req, res) {

try {

const resume = new Resume({
 name: req.file.originalname,
 filename: req.file.filename,
 filepath: req.file.path
});

await resume.save();

res.json({
 message: "Resume uploaded successfully",
 file: resume
});

} catch (err) {

res.status(500).json({ error: err.message });

}

}

module.exports = { uploadResume };