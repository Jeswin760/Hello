import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Load env variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());  // parse JSON body
app.use(express.urlencoded({ extended: true })); // parse form-data

// -------------------- MODEL --------------------
const todoSchema = new mongoose.Schema({
  text: { type: String, required: true },
}, { timestamps: true });

const Todo = mongoose.model("Todo", todoSchema);

// -------------------- ROUTES --------------------

// ➤ Create a new todo
app.post("/api/todos", async (req, res) => {
  try {
    const todo = new Todo({ text: req.body.text });
    const savedTodo = await todo.save();
    res.status(201).json(savedTodo);
    console.log(req.body)
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ➤ Get all todos
app.get("/api/todos", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ➤ Update todo
app.put("/api/todos/:id", async (req, res) => {
  try {
    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedTodo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ➤ Delete todo
app.delete("/api/todos/:id", async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Todo deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// -------------------- DATABASE --------------------
mongoose.connect("mongodb+srv://index:index@cluster0.b5bjsgk.mongodb.net/Todo-list", {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => {
  console.error("❌ MongoDB connection error:", err);
  process.exit(1);
});

// -------------------- SERVER --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
