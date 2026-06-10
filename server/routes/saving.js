import express from "express";

import {
  getPaginatedSavings,
  addSaving,
  deleteSaving,
  editSaving,
  editSaved,
} from "../controllers/savingController.js";

const router = express.Router();

router.get("/", getPaginatedSavings);

router.post("/", async (req, res) => addSaving(req, res));

router.put("/", async (req, res) => editSaving(req, res));

router.put("/saved", async (req, res) => editSaved(req, res));

router.delete("/", async (req, res) => deleteSaving(req, res));

export default router;
