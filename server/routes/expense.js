import express from "express";
import {
  addExpense,
  editExpense,
  deleteExpense,
  getPaginatedExpenses,
} from "../controllers/expenseController.js";

const router = express.Router();

router.get("/", async (req, res) => getPaginatedExpenses(req, res));

router.post("/", async (req, res) => addExpense(req, res));

router.put("/", async (req, res) => editExpense(req, res));

router.delete("/", async (req, res) => deleteExpense(req, res));

export default router;
