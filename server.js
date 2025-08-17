import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb+srv://vigneshviggu0001:0Q36uXln6kCYUFRr@cluster0.zmfmahv.mongodb.net/")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Schema
const TaskSchema = new mongoose.Schema({ text: String });
const Task = mongoose.model("Task", TaskSchema);

// Routes
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

app.post("/tasks", async (req, res) => {
  const task = new Task({ text: req.body.text });
  await task.save();
  res.json(task);
});

// Start Server
app.listen(5000, () => console.log("Server running on port 5000"));
