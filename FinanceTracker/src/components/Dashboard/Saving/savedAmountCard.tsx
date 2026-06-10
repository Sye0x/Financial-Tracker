import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";

import { useSelector } from "react-redux";
import type { RootState } from "../../../state/store";

export default function SavingCard() {
  const budget = useSelector((state: RootState) => state.budget);
  const { totalAmount } = useSelector(
    (state: RootState) => state.savingSummary,
  );

  return (
    <Card className="flex flex-col justify-between rounded-3xl border shadow-sm transition-all duration-300 hover:shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-semibold">
            Total Amount Saved
          </CardTitle>

          <p className="text-sm text-muted-foreground">Sum of amount saved</p>
        </div>
      </CardHeader>

      {/* Card Content */}
      <CardContent>
        <div className="space-y-2">
          {totalAmount === undefined ? (
            <p>Loading...</p>
          ) : (
            <>
              <h2 className="text-4xl font-bold tracking-tight">
                {budget.currency}

                <span> {Number(totalAmount).toLocaleString()}</span>
              </h2>
            </>
          )}
        </div>
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground">
        Updated just now
      </CardFooter>
    </Card>
  );
}
