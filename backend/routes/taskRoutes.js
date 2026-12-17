const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

function handleError(res, error) {
  const badInput = error.name === "ValidationError" || error.name === "CastError";
  res.status(badInput ? 400 : 500).json({ message: error.message });
}

// View all tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    handleError(res, error);
  }
});

// Add a task
router.post("/", async (req, res) => {
  try {
    const { title, description } = req.body || {};
    const task = await Task.create({ title, description });
    res.status(201).json(task);
  } catch (error) {
    handleError(res, error);
  }
});

// Edit or complete a task
router.put("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    const { title, description, completed } = req.body || {};
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (completed !== undefined) task.completed = completed;

    await task.save();
    res.json(task);
  } catch (error) {
    handleError(res, error);
  }
});

// Delete a task
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;