const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use(express.static("public"));

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/placementDB")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));


// Schema
const studentSchema = new mongoose.Schema({
    name: String,
    department: String,
    company: String,
    salary: Number
});

const Student = mongoose.model("Student", studentSchema);

// Routes

// Add student
app.post("/add", async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.send("Student Added");
});

// Get all students
app.get("/students", async (req, res) => {
    const data = await Student.find();
    res.json(data);
});

// Delete student
app.delete("/delete/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

// Update student
app.put("/update/:id", async (req, res) => {
    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.send("Updated");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port http://localhost:3000");
});