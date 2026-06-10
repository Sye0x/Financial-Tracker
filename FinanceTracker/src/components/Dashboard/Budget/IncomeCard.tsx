import { useState, useEffect } from "react";
import { Plus } from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../../state/store";

import { useUpdateBudget } from "@/api/budget/budgetQueries";
import { setBudget } from "@/state/budget/budgetSlice";

export default function IncomeCard() {
  const budget = useSelector((state: RootState) => state.budget);
  const updateBudgetMutation = useUpdateBudget();
  const dispatch = useDispatch();

  const [open, setOpen] = useState(false);

  const [amountInput, setAmountInput] = useState("");
  const [selectCurrency, setSelectCurrency] = useState("$");
  const [error, setError] = useState("");

  const [displayAmount, setDisplayAmount] = useState("0");
  const [displayCurrency, setDisplayCurrency] = useState("$");

  useEffect(() => {
    if (budget && !open) {
      setAmountInput(budget.amount);
      setSelectCurrency(budget.currency);

      setDisplayAmount(budget.amount);
      setDisplayCurrency(budget.currency);
    }
  }, [budget, open]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const amount = formData.get("amount") as string;

    if (!amount || Number(amount) <= 0) {
      setError("Please enter a valid amount greater than 0");
      return;
    }

    if (!selectCurrency) {
      setError("Please select a currency");
      return;
    }

    try {
      setError("");
      console.log("Budget income card", budget);
      await updateBudgetMutation.mutateAsync({
        id: budget.id,
        amount,
        currency: selectCurrency,
      });
      dispatch(
        setBudget({
          id: budget.id,
          amount,
          currency: selectCurrency,
        }),
      );

      setDisplayAmount(amount);
      setDisplayCurrency(selectCurrency);

      setOpen(false);
    } catch (error) {
      console.error("Failed to update budget:", error);
      setError("Failed to update budget. Please try again.");
    }
  }

  const handleDialogChange = (open: boolean) => {
    setOpen(open);

    if (!open && budget) {
      setError("");
      setAmountInput(budget.amount);
      setSelectCurrency(budget.currency);
    }
  };

  return (
    <Card className="rounded-3xl border shadow-sm transition-all duration-300 hover:shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-semibold">
            Monthly Income
          </CardTitle>

          <p className="text-sm text-muted-foreground">
            Monthly income overview
          </p>
        </div>

        <Dialog open={open} onOpenChange={handleDialogChange}>
          <DialogTrigger asChild>
            <Button className="h-10 w-10 rounded-full">
              <Plus className="size-5" />
            </Button>
          </DialogTrigger>

          <DialogContent className="rounded-3xl sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Set Monthly Budget</DialogTitle>

              <DialogDescription>
                Set your monthly income budget. This will help track your
                expenses.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit}>
              <div className="space-y-5 py-4">
                {/* Amount */}
                <div className="space-y-2">
                  <Label htmlFor="budget-amount">Amount</Label>

                  <Input
                    id="budget-amount"
                    name="amount"
                    type="number"
                    placeholder="Enter amount"
                    value={amountInput}
                    onChange={(e) => {
                      setAmountInput(e.target.value);

                      if (error) setError("");
                    }}
                    className="rounded-xl"
                  />
                </div>

                {/* Currency */}
                <div className="space-y-2">
                  <Label>Currency</Label>

                  <Select
                    value={selectCurrency}
                    onValueChange={(value) => {
                      setSelectCurrency(value);

                      if (error) setError("");
                    }}
                  >
                    <SelectTrigger className="w-full rounded-xl">
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="$">Dollar (USD) - $</SelectItem>

                        <SelectItem value="€">Euro (EUR) - €</SelectItem>

                        <SelectItem value="Rs.">Rupee (PKR) - Rs.</SelectItem>

                        <SelectItem value="£">
                          British Pound (GBP) - £
                        </SelectItem>

                        <SelectItem value="¥">
                          Japanese Yen (JPY) - ¥
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                {/* Error */}
                {error && (
                  <div className="rounded-lg bg-red-50 p-3 text-sm text-red-500 dark:bg-red-950/20">
                    {error}
                  </div>
                )}
              </div>

              <DialogFooter>
                <Button
                  type="submit"
                  className="w-full rounded-xl"
                  disabled={
                    !amountInput ||
                    !selectCurrency ||
                    updateBudgetMutation.isPending
                  }
                >
                  {updateBudgetMutation.isPending ? "Saving..." : "Save Budget"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>

      {/* Card Content */}
      <CardContent>
        <div className="space-y-2">
          {budget.amount === undefined ? (
            <p>Loading...</p>
          ) : (
            <>
              <h2 className="text-4xl font-bold tracking-tight">
                {displayCurrency}

                <span> {Number(displayAmount).toLocaleString()}</span>
              </h2>

              <p className="text-sm text-muted-foreground">
                Current available balance this month
              </p>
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
