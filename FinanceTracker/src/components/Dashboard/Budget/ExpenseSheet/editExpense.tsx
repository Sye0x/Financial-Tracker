import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import ExpenseFormFields from "./ExpenseForm";

type EditProps = {
  editOpen: boolean;
  setEditOpen: (value: boolean) => void;
  editForm: {
    title: string;
    category: string;
    amount: string;
  };
  setEditForm: (value: any) => void;
  editErrors: {
    title: string;
    category: string;
    amount: string;
  };
  handleEdit: (e: React.FormEvent<HTMLFormElement>) => void;
  editExpenseMutation: {
    isPending: boolean;
  };
};

export default function EditExpense({
  editOpen,
  setEditOpen,
  editForm,
  setEditForm,
  editErrors,
  handleEdit,
  editExpenseMutation,
}: EditProps) {
  return (
    <Dialog open={editOpen} onOpenChange={setEditOpen}>
      <DialogContent className="rounded-3xl sm:max-w-106">
        <DialogHeader>
          <DialogTitle>Edit Expense</DialogTitle>
          <DialogDescription>Update the expense details.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleEdit}>
          <div className="space-y-4 py-4">
            <ExpenseFormFields
              form={editForm}
              errors={editErrors}
              onChange={(field, value) =>
                setEditForm((prev: any) => ({
                  ...prev,
                  [field]: value,
                }))
              }
            />
          </div>

          <DialogFooter>
            <Button type="submit" className="w-full rounded-xl">
              {editExpenseMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
