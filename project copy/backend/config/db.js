const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://krish:krish123@cluster0.5wovzcm.mongodb.net/jobhelper?retryWrites=true&w=majority")
.then(() => {
    console.log("MongoDB Atlas connected successfully");
})
.catch((err) => {
    console.log("MongoDB connection error:", err);
});