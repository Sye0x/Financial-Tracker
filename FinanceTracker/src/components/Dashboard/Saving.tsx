import GoalSavingCard from "./Saving/goalAmountCard";
import SavingCard from "./Saving/savedAmountCard";
import SavingSheet from "./Saving/SavingSheet";
import GoalsCompletionCard from "./Saving/goalCompletionPercentCard";

export default function Saving() {
  return (
    <div className="min-h-screen w-full bg-background">
      <header className="flex h-16 w-full items-center justify-between border-b bg-card px-8">
        <h1 className="text-2xl font-bold tracking-tight">Savings</h1>
      </header>

      <div className="grid gap-6 p-8 md:grid-cols-3">
        <SavingCard />
        <GoalSavingCard />
        <GoalsCompletionCard />
      </div>
      <div className="px-8">
        <SavingSheet />
      </div>
    </div>
  );
}
