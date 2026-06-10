import express from "express";
import { prisma } from "../lib/prisma.js";

export const getOverviewData = async (req, res) => {
  const { userId } = req.query;

  try {
    const budget = await prisma.budget.findFirst({ where: { userId } });

    if (!budget) {
      return res.status(404).json({ message: "Budget not found" });
    }

    const expenseResult = await prisma.expense.aggregate({
      where: { budgetId: budget.id },
      _count: true,
      _sum: { amount: true },
    });

    const totalExpenses = expenseResult._count;
    const totalExpenseAmount = expenseResult._sum.amount ?? 0;

    const savingResult = await prisma.saving.aggregate({
      where: { userId },
      _count: true,
      _sum: { saved: true, savingAmount: true },
    });

    const totalSavings = savingResult._count;
    const totalSavingAmount = Number(savingResult._sum.saved ?? 0);
    const totalSavingGoalAmount = Number(savingResult._sum.savingAmount ?? 0);

    return res.status(200).json({
      budget,
      totalExpenses,
      totalExpenseAmount,
      totalSavings,
      totalSavingAmount,
      totalSavingGoalAmount,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
