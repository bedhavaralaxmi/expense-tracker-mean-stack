import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcrypt";

// Routes
import authRoutes from "./routes/auth.js";
import expenseRoutes from "./routes/expenses.js";

dotenv.config();
const app = express();


// Middleware

app.use(cors());
app.use(express.json()); //  this  for json requests

// Health Check

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    port: process.env.PORT || 5001
  });
});

// API Routes

app.use("/api", authRoutes);
app.use("/api/expenses", expenseRoutes);

// Database + Server

const PORT = process.env.PORT || 5001;

mongoose
  .connect(process.env.MONGO_URI, { dbName: "expenseApp" })
  .then(() => {
    console.log("MongoDB Connected ✅");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} 👍`);
    });
  })
  .catch((error) => {
    console.error("MongoDB Connection Failed ❌", error);
  });

export default app;















//"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaWF0IjoxNzYwMjY0MjMyLCJleHAiOjE3NjAyNjc4MzJ9.3B5_mU0dPqz5LOCnPL381wHw3TVxwdpQp94jlu6ENE0"
 // http://localhost:5001/api/expenses  -post (add expnse)

 // http://localhost:5001/api/expenses - get (show expense)

 // http://localhost:5001/api/expenses/68ebeea0a5aa1a278e0dd8c8 -put (updated expense)- same url used for delete just select delete mothod body empty send it will delete the expense.
   

// 68ebeea0a5aa1a278e0dd8c8