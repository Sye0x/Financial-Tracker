import express from "express";
import { prisma } from "../lib/prisma.js";

export const getPaginatedExpenses = async (req, res) => {
  const { budgetId, pageNumber, amountSortAsc, search } = req.query;
  const page = Number(pageNumber) || 1;
  const skip = (page - 1) * 5;

  try {
    let userExpenses;

    userExpenses = await prisma.expense.findMany({
      where: {
        budgetId,
        ...(search && { title: { contains: search } }),
      },
      skip: !search ? skip : undefined,
      take: 5,
      ...(!search && {
        orderBy: {
          amount: amountSortAsc,
        },
      }),
    });

    const totalExpenses = await prisma.expense.count({
      where: {
        budgetId,
      },
    });

    const allExpenses = await prisma.expense.findMany({ where: { budgetId } });

    const totalExpenseAmount = allExpenses.reduce(
      (total, item) => total + Number(item.amount),
      0,
    );

    return res.status(200).json({
      expenses: userExpenses,
      totalExpenses,
      totalExpenseAmount,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const addExpense = async (req, res) => {
  const { budgetId, title, amount, category, date } = req.body;

  try {
    if (!budgetId || !title || !amount || !category || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    await prisma.expense.create({
      data: {
        budgetId,
        title,
        amount,
        category,
        date: new Date(),
      },
    });

    const userExpenses = await prisma.expense.findMany({ where: { budgetId } });

    return res.status(201).json({
      message: "Expense added successfully",
      expenses: userExpenses,
    });
  } catch (error) {
    console.error("Error adding expense:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const editExpense = async (req, res) => {
  // Use expenseId passed from frontend instead of index
  const { budgetId, expenseId, title, amount, category } = req.body;

  try {
    if (!budgetId || !expenseId || !title || !amount || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const updatedDocument = await prisma.expense.update({
      where: {
        id: expenseId,
      },
      data: {
        title: title,
        amount: amount,
        category: category,
      },
    });

    if (!updatedDocument) {
      return res.status(404).json({ message: "Expense document not found" });
    }

    const userExpenses = await prisma.expense.findMany({ where: { budgetId } });

    return res.status(200).json({
      message: "Expense edited successfully",
      expenses: userExpenses,
    });
  } catch (error) {
    console.error("Error editing expense:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteExpense = async (req, res) => {
  // Use expenseId passed from frontend instead of index
  const { budgetId, expenseId } = req.body;

  try {
    if (!budgetId || !expenseId) {
      return res
        .status(400)
        .json({ message: "User ID and Expense ID are required" });
    }

    const deletedDocument = await prisma.expense.delete({
      where: {
        id: expenseId,
      },
    });

    if (!deletedDocument) {
      return res.status(404).json({ message: "Expense document not found" });
    }

    const userExpenses = await prisma.expense.findMany({ where: { budgetId } });

    return res.status(200).json({
      message: "Expense deleted successfully",
      expenses: userExpenses,
    });
  } catch (error) {
    console.error("Error deleting expense:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
