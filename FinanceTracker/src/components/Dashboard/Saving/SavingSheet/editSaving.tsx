import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import SavingFormFields from "./SavingForm";

type EditProps = {
  editOpen: boolean;
  setEditOpen: (value: boolean) => void;
  editForm: {
    title: string;
    savingAmount: string;
  };
  setEditForm: (value: any) => void;
  editErrors: {
    title: string;
    savingAmount: string;
  };
  handleEdit: (e: React.FormEvent<HTMLFormElement>) => void;
  editSavingMutation: {
    isPending: boolean;
  };
};

export default function EditSaving({
  editOpen,
  setEditOpen,
  editForm,
  setEditForm,
  editErrors,
  handleEdit,
  editSavingMutation,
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
            <SavingFormFields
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
              {editSavingMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
