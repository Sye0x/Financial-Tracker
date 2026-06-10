import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useSelector } from "react-redux";
import type { RootState } from "../../../state/store";

export default function RemainingBudgetCard() {
  const budget = useSelector((state: RootState) => state.budget);
  const { totalAmount } = useSelector(
    (state: RootState) => state.expenseSummary,
  );

  const budgetAmount = Number(budget?.amount || 0);

  const remainingBalance = budgetAmount - Number(totalAmount);

  return (
    <Card className="rounded-3xl border shadow-sm transition-all duration-300 hover:shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-semibold">
            Remaining Balance
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Remaining monthly budget
          </p>
        </div>
      </CardHeader>

      <CardContent>
        <h2 className="text-4xl font-bold tracking-tight">
          {budget?.currency || ""}{" "}
          <span>{remainingBalance.toLocaleString()}</span>
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Current remaining budget
        </p>
      </CardContent>

      <CardFooter className="text-sm text-muted-foreground">
        Updated just now
      </CardFooter>
    </Card>
  );
}
