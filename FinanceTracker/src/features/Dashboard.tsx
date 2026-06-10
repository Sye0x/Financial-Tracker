import Sidebar from "@/components/Dashboard/sidebar";
import { useState, useEffect } from "react";

import Home from "@/components/Dashboard/Home";
import InvestmentsTracker from "@/components/Dashboard/InvestmentsTracker";
import Budget from "@/components/Dashboard/Budget";
import Saving from "@/components/Dashboard/Saving";
import Profile from "@/components/Dashboard/Budget/Profile";

import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../state/store";
import { setBudget } from "@/state/budget/budgetSlice";

import { setExpenseSummary } from "@/state/expense/expenseSlice";
import { setSavingSummary } from "@/state/saving/savingSlice";
import { useGetOverviewData } from "@/api/overviewData/overviewQueries";

export default function Dashboard() {
  const [currentScreen, setCurrentScreen] = useState("Home");

  const user = useSelector((state: RootState) => state.user);

  const dispatch = useDispatch<AppDispatch>();
  const { data: overviewData } = useGetOverviewData({ userId: user.id });

  const renderScreen = () => {
    switch (currentScreen) {
      case "Home":
        return <Home />;
      case "Budgeting":
        return <Budget />;
      case "Investments":
        return <InvestmentsTracker />;
      case "Savings":
        return <Saving />;
      case "Profile":
        return <Profile />;
      default:
        return <Home />;
    }
  };

  useEffect(() => {
    if (!overviewData) return;

    dispatch(
      setBudget({
        amount: overviewData.budget.amount,
        currency: overviewData.budget.currency,
        id: overviewData.budget.id,
      }),
    );

    dispatch(
      setExpenseSummary({
        totalExpense: overviewData.totalExpenses,
        totalAmount: overviewData.totalExpenseAmount,
        totalPages: String(Math.ceil(overviewData.totalExpenses / 5)),
      }),
    );

    dispatch(
      setSavingSummary({
        totalSaving: overviewData.totalSavings,
        totalAmount: overviewData.totalSavingAmount,
        totalPages: String(Math.ceil(overviewData.totalSavings / 5)),
        totalGoalAmount: overviewData.totalSavingGoalAmount,
      }),
    );
  }, [overviewData, dispatch]);

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar setCurrentScreen={setCurrentScreen} />
      <div className="flex-1">{renderScreen()}</div>
    </div>
  );
}
