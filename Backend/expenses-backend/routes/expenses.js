import express from "express";
import mongoose from "mongoose";
import auth from "../middleware/auth.js";

const router = express.Router();

const expenseSchema = new mongoose.Schema({
  title: String,
  amount: Number,
  category: String,
  date: String,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
});

const Expense = mongoose.model("Expense", expenseSchema);

//  ADD EXPENSE
router.post("/", auth, async (req, res) => {
  try {
    const expense = new Expense({
      title: req.body.title,
      amount: req.body.amount,
      category: req.body.category,
      date: req.body.date,
      userId: req.userId   //  KEY
    });

    await expense.save();
    res.json({ message: "Expense added successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET EXPENSES 
router.get("/", auth, async (req, res) => {
  try {
    console.log("LOGGED IN USER ID:", req.userId); // debug line
    const expenses = await Expense.find({ userId: req.userId });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
