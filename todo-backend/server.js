import express from "express";
import cors from "cors";
import pool from "./db.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Create task
app.post("/api/tasks", async (req, res) => {
  const { title, description } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO task (title, description, completed) VALUES (?, ?, ?)",
      [title, description, false]
    );
    res.status(201).json({ id: result.insertId, title, description });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error adding task" });
  }
});

// ✅ Get last 5 uncompleted tasks
app.get("/api/tasks", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM task WHERE completed = false ORDER BY id DESC LIMIT 5"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching tasks" });
  }
});

// ✅ Mark task as done
app.put("/api/tasks/:id/done", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("UPDATE task SET completed = true WHERE id = ?", [id]);
    res.json({ message: "Task marked as completed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating task" });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
