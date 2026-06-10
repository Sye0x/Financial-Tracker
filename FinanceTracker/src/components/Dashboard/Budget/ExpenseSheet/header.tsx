import { CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import ExpenseFormFields from "./ExpenseForm";

type HeaderProps = {
  search: string;
  setSearch: (value: string) => void;
  addOpen: boolean;
  setAddOpen: (value: boolean) => void;
  addForm: {
    title: string;
    category: string;
    amount: string;
  };
  setAddForm: (value: any) => void;
  addErrors: {
    title: string;
    category: string;
    amount: string;
  };
  handleAdd: (e: React.FormEvent<HTMLFormElement>) => void;
  addExpenseMutation: {
    isPending: boolean;
  };
};

export default function Header({
  search,
  setSearch,
  addOpen,
  setAddOpen,
  addForm,
  setAddForm,
  addErrors,
  handleAdd,
  addExpenseMutation,
}: HeaderProps) {
  return (
    <CardHeader className="flex flex-row items-center justify-between">
      <div>
        <CardTitle className="text-xl font-semibold">Expense Sheet</CardTitle>
        <p className="text-sm text-muted-foreground">
          Track all your daily expenses
        </p>
      </div>
      <div className="flex items-center gap-10">
        <Input
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button className="h-10 w-10 rounded-full">
              <Plus className="size-5" />
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-3xl sm:max-w-106">
            <DialogHeader>
              <DialogTitle>Create Expense</DialogTitle>
              <DialogDescription>Add a new expense entry.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAdd}>
              <div className="space-y-4 py-4">
                <ExpenseFormFields
                  form={addForm}
                  errors={addErrors}
                  onChange={(field, value) =>
                    setAddForm((prev: any) => ({
                      ...prev,
                      [field]: value,
                    }))
                  }
                />
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full rounded-xl">
                  {addExpenseMutation.isPending ? "Adding..." : "Add Expense"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </CardHeader>
  );
}
