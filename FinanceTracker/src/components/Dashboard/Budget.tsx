import IncomeCard from "./Budget/IncomeCard";
import ExpenseCard from "./Budget/ExpenseCard";

import ExpenseSheet from "./Budget/ExpenseSheet";
import RemainingBudgetCard from "./Budget/RemainingBudget";
export default function Budget() {
  return (
    <div className="min-h-screen w-full bg-background">
      <header className="flex h-16 w-full items-center justify-between border-b bg-card px-8">
        <h1 className="text-2xl font-bold tracking-tight">Budgeting</h1>
      </header>

      <div className="grid gap-6 p-8 md:grid-cols-3">
        <IncomeCard />
        <ExpenseCard />
        <RemainingBudgetCard />
      </div>

      <div className="px-8">
        <ExpenseSheet />
      </div>
    </div>
  );
}
