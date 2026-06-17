const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log(error);
  });


// Task Schema
const taskSchema = new mongoose.Schema({
  text: String,
  completed: {
    type: Boolean,
    default: false
  }
});

const Task = mongoose.model("Task", taskSchema);


// GET all tasks
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});


// ADD new task
app.post("/tasks", async (req, res) => {

  const newTask = new Task({
    text: req.body.text
  });

  await newTask.save();

  res.json(newTask);
});


// UPDATE task
app.put("/tasks/:id", async (req, res) => {

  const task = await Task.findById(req.params.id);

  task.completed = !task.completed;

  await task.save();

  res.json({
    message: "Task updated"
  });
});


// DELETE task
app.delete("/tasks/:id", async (req, res) => {

  await Task.findByIdAndDelete(req.params.id);

  res.json({
    message: "Task deleted"
  });
});


const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});