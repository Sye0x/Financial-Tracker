import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useSelector } from "react-redux";
import type { RootState } from "@/state/store";

export default function GoalSavingCard() {
  const { totalGoalAmount, totalAmount } = useSelector(
    (state: RootState) => state.savingSummary,
  );

  const completionPercentage =
    Number(totalGoalAmount) > 0
      ? Math.min((Number(totalAmount) / Number(totalGoalAmount)) * 100, 100)
      : 0;

  return (
    <Card className="flex h-60 w-full justify-between rounded-3xl transition-all duration-300">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-2">
        <div>
          <CardTitle className="text-lg font-semibold">
            Total Goals Completion
          </CardTitle>

          <p className="text-sm text-muted-foreground">
            Overall progress toward all saving goals
          </p>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          {completionPercentage.toFixed(1)}%
        </h2>

        <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </CardContent>

      <CardFooter className="text-[0.8rem] font-bold text-muted-foreground">
        <p>
          {Number(totalAmount).toLocaleString()} saved of{" "}
          {Number(totalGoalAmount).toLocaleString()}
        </p>
      </CardFooter>
    </Card>
  );
}
