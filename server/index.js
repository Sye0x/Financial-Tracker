import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.js";
import budgetRoutes from "./routes/budget.js";
import expenseRouter from "./routes/expense.js";
import savingRouter from "./routes/saving.js";
import OverviewRouter from "./routes/overviewData.js";
import "./lib/prisma.js";

dotenv.config();
// import connectDB from "./config/db.js";

// connectDB();

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/budget", budgetRoutes);
app.use("/api/expenses", expenseRouter);
app.use("/api/saving", savingRouter);
app.use("/api/overviewData", OverviewRouter);
// Test Route
app.get("/", (req, res) => {
  res.json({
    message: "Server running successfully",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
