import express from "express";
import { prisma } from "../lib/prisma.js";

export const getPaginatedSavings = async (req, res) => {
  const { userId, pageNumber, amountSortAsc, search } = req.query;

  const page = Number(pageNumber) || 1;
  const skip = (page - 1) * 5;

  try {
    let userSaving;

    userSaving = await prisma.saving.findMany({
      where: {
        userId,
        ...(search && { title: { contains: search } }),
      },
      skip: !search ? skip : undefined,
      take: 5,
      ...(!search && {
        orderBy: {
          saved: amountSortAsc,
        },
      }),
    });

    const totalSavings = await prisma.saving.count({
      where: {
        userId,
      },
    });

    const allSaving = await prisma.saving.findMany({ where: { userId } });

    const totalSavingAmount = allSaving.reduce(
      (total, item) => total + Number(item.saved),
      0,
    );

    const totalSavingGoalAmount = allSaving.reduce(
      (total, item) => total + Number(item.savingAmount),
      0,
    );

    return res.status(200).json({
      savings: userSaving,
      totalSavings,
      totalSavingAmount,
      totalSavingGoalAmount,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const addSaving = async (req, res) => {
  const { userId, title, savingAmount } = req.body;

  try {
    if (!userId || !title || !savingAmount) {
      return res.status(400).json({ message: "All fields are required" });
    }

    await prisma.saving.create({
      data: {
        userId,
        title,
        savingAmount,
        saved: 0,
      },
    });

    const userSaving = await prisma.saving.findMany({ where: { userId } });

    return res.status(201).json({
      message: "Saving added successfully",
      savings: userSaving,
    });
  } catch (error) {
    console.error("Error adding saving:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const editSaving = async (req, res) => {
  const { userId, savingId, title, savingAmount } = req.body;

  try {
    if (!userId || !savingId || !title || !savingAmount) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const updatedDocument = await prisma.saving.update({
      where: {
        id: savingId,
      },
      data: {
        userId,
        title,
        savingAmount,
      },
    });

    if (!updatedDocument) {
      return res.status(404).json({ message: "Saving document not found" });
    }

    const userSaving = await prisma.saving.findMany({ where: { userId } });

    return res.status(200).json({
      message: "Saving edited successfully",
      expenses: userSaving,
    });
  } catch (error) {
    console.error("Error editing saving:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const editSaved = async (req, res) => {
  const { savingId, saved, opt } = req.body;
  try {
    if (!savingId || saved === undefined || opt === undefined) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    if (opt !== "+" && opt !== "-") {
      return res.status(400).json({
        message: "opt must be '+' or '-'",
      });
    }

    const document = await prisma.saving.findUnique({
      where: {
        id: savingId,
      },
    });
    if (!document) {
      return res.status(404).json({
        message: "Saving document not found",
      });
    }

    const updatedDocument = await prisma.saving.update({
      where: {
        id: savingId,
      },
      data: {
        saved: {
          ...(opt === "+"
            ? { increment: Number(saved) }
            : { decrement: Number(saved) }),
        },
      },
    });

    return res.status(200).json({
      message: "Saving edited successfully",
      saving: updatedDocument,
    });
  } catch (error) {
    console.error("Error editing saving:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const deleteSaving = async (req, res) => {
  // Use savingId passed from frontend instead of index
  const { userId, savingId } = req.body;

  try {
    if (!userId || !savingId) {
      return res
        .status(400)
        .json({ message: "User ID and Saving ID are required" });
    }

    const deletedDocument = await prisma.saving.delete({
      where: {
        id: savingId,
      },
    });

    if (!deletedDocument) {
      return res.status(404).json({ message: "Saving document not found" });
    }

    const userSaving = await prisma.saving.findMany({ where: { userId } });

    return res.status(200).json({
      message: "Saving deleted successfully",
      expenses: userSaving,
    });
  } catch (error) {
    console.error("Error deleting saving:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
