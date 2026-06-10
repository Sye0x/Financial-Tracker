import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useSelector } from "react-redux";
import type { RootState } from "../../../state/store";

export default function GoalSavingCard() {
  const { totalGoalAmount, totalAmount } = useSelector(
    (state: RootState) => state.savingSummary,
  );

  const completionPercentage =
    Number(totalGoalAmount) > 0
      ? Math.min((Number(totalAmount) / Number(totalGoalAmount)) * 100, 100)
      : 0;

  return (
    <Card className="rounded-3xl border shadow-sm transition-all duration-300 hover:shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-semibold">
            Total Goals Completion
          </CardTitle>

          <p className="text-sm text-muted-foreground">
            Overall progress toward all saving goals
          </p>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <p className="text-4xl font-bold tracking-tight">
            {completionPercentage.toFixed(1)}%
          </p>

          <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>

          <p className="text-sm text-muted-foreground">
            {Number(totalAmount).toLocaleString()} saved of{" "}
            {Number(totalGoalAmount).toLocaleString()}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
