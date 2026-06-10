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
import SavingFormFields from "./SavingForm";

type HeaderProps = {
  search: string;
  setSearch: (value: string) => void;
  addOpen: boolean;
  setAddOpen: (value: boolean) => void;
  addForm: {
    title: string;
    savingAmount: string;
  };
  setAddForm: (value: any) => void;
  addErrors: {
    title: string;
    savingAmount: string;
  };
  handleAdd: (e: React.FormEvent<HTMLFormElement>) => void;
  addSavingMutation: {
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
  addSavingMutation,
}: HeaderProps) {
  return (
    <CardHeader className="flex flex-row items-center justify-between">
      <div>
        <CardTitle className="text-xl font-semibold">Saving Sheet</CardTitle>
        <p className="text-sm text-muted-foreground">Track all Savings</p>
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
              <DialogTitle>Create a new Saving</DialogTitle>
              <DialogDescription>Add a new saving entry.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAdd}>
              <div className="space-y-4 py-4">
                <SavingFormFields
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
                  {addSavingMutation.isPending ? "Adding..." : "Add Expense"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </CardHeader>
  );
}
