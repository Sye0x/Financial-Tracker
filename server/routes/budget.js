import express from "express";
import { getBudget, editBudget } from "../controllers/budgetController.js";

const router = express.Router();

router.put("/:id", async (req, res) => editBudget(req, res));

router.get("/:userId", async (req, res) => getBudget(req, res));

export default router;
