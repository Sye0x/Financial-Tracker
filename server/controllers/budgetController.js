import express from "express";
import { prisma } from "../lib/prisma.js";
//
// ================= GET BUDGET =================
//
export const getBudget = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) {
      return res.status(400).json({ message: "User ID required" });
    }

    let budget = await prisma.budget.findFirst({
      where: { userId },
    });
    if (!budget || budget.length === 0) {
      budget = await prisma.budget.create({
        data: {
          userId,
          currency: "$",
          amount: "0",
        },
      });
      console.log("New budget created:", budget.id);
      return res.status(201).json({
        // 201 = Created
        message: "Budget created",
        id: budget.id,
        currency: budget.currency,
        amount: budget.amount,
      });
    }

    return res.status(200).json({
      message: "Success",
      id: budget.id,
      currency: budget.currency,
      amount: budget.amount,
    });
  } catch (err) {
    console.error("getBudget error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//
// ================= EDIT BUDGET =================
//

export const editBudget = async (req, res) => {
  try {
    const { amount, currency, id } = req.body;

    if (!amount || !currency) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const budget = await prisma.budget.findFirst({ where: { id } });
    if (!budget) {
      return res.status(404).json({
        message: "Budget not found",
      });
    }

    const updatedBudget = await prisma.budget.update({
      where: { id },
      data: {
        amount,
        currency,
      },
    });

    return res.status(200).json({
      message: "Budget updated successfully",
      budget: {
        amount: updatedBudget.amount,
        currency: updatedBudget.currency,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
