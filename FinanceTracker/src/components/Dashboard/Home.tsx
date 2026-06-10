import DetailCard from "../reuseables/squareDetailCard";
import GoalCompletionCard from "../reuseables/savingGoalCompletion";
// Redux
import { useSelector } from "react-redux";
import type { RootState } from "../../state/store";

export default function Home() {
  const budget = useSelector((state: RootState) => state.budget);
  const savings = useSelector((state: RootState) => state.savingSummary);

  const { totalAmount } = useSelector(
    (state: RootState) => state.expenseSummary,
  );

  const { firstName } = useSelector((state: RootState) => state.user);
  const displayName = firstName.split(" ")[0];
  const remainingBudget = Number(budget.amount || 0) - Number(totalAmount || 0);

  const currentMonth = new Date().toLocaleString("default", {
    month: "long",
  });

  return (
    <div className="min-h-screen space-y-6">
      <header className="flex h-16 w-full items-center justify-between border-b bg-card px-8">
        <h1 className="text-2xl font-bold tracking-tight">Home</h1>
      </header>
      {/* Header */}
      <div className="px-6 py-2">
        <h1 className="text-2xl font-bold md:text-3xl">
          Welcome, {displayName}
        </h1>

        <p className="text-muted-foreground">
          Here's your financial overview for {currentMonth}.
        </p>
      </div>

      {/*Budget Summary Cards */}
      <div className="px-6">
        <h1 className="text-xl font-bold md:text-2xl">
          Budget & Expense Overview
        </h1>
        <div className="flex flex-col md:flex-row">
          <DetailCard
            amount={budget.amount}
            currency={budget.currency}
            heading="Monthly Budget"
            subHeading="Monthly income amount"
            footerNote={`Total income of ${currentMonth}`}
          />

          <DetailCard
            amount={totalAmount}
            currency={budget.currency}
            heading="Monthly Expense"
            subHeading="Monthly expense amount"
            footerNote={`Total expense of ${currentMonth}`}
          />

          <DetailCard
            amount={String(remainingBudget)}
            currency={budget.currency}
            heading="Remaining Budget"
            subHeading="Available amount"
            footerNote={`Remaining budget for ${currentMonth}`}
          />
        </div>
      </div>

      {/*Saving Summary Cards */}
      <div className="px-6">
        <h1 className="text-xl font-bold md:text-2xl">Savings Overview</h1>
        <div className="flex flex-col md:flex-row">
          <DetailCard
            amount={savings.totalAmount}
            currency={budget.currency}
            heading="Total Amount Saved"
            subHeading="Sum of amount saved"
            footerNote={`Total Saving of ${currentMonth}`}
          />

          <DetailCard
            amount={savings.totalGoalAmount}
            currency={budget.currency}
            heading="Total Goal Amount"
            subHeading="Sum of saving goals"
            footerNote={`Total Saving of ${currentMonth}`}
          />

          <GoalCompletionCard />
        </div>
      </div>
    </div>
  );
}
