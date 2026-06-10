import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useSelector } from "react-redux";
import type { RootState } from "../../../state/store";

export default function ExpenseCard() {
  const budget = useSelector((state: RootState) => state.budget);
  const { totalAmount } = useSelector(
    (state: RootState) => state.expenseSummary,
  );

  return (
    <Card className="rounded-3xl border shadow-sm transition-all duration-300 hover:shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-semibold">Total Expense</CardTitle>

          <p className="text-sm text-muted-foreground">
            Monthly spending overview
          </p>
        </div>
      </CardHeader>

      <CardContent>
        <h2 className="text-4xl font-bold tracking-tight">
          {budget?.currency} {totalAmount.toLocaleString()}
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Total expenses tracked this month
        </p>
      </CardContent>

      <CardFooter className="text-sm text-muted-foreground">
        Updated just now
      </CardFooter>
    </Card>
  );
}
