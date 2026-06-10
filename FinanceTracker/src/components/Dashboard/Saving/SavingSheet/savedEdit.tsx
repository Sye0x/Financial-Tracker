import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import SavedFormFields from "./savedForm";
import { useEffect } from "react";

type EditProps = {
  editOpen: boolean;
  setEditOpen: (value: boolean) => void;
  editForm: {
    saved: string;
    checkSaved: string;
    opt: string;
  };
  setEditForm: (value: any) => void;
  editErrors: {
    saved: string;
    checkSaved: string;
    opt: string;
  };
  handleEdit: (e: React.FormEvent<HTMLFormElement>) => void;
  editSavedMutation: {
    isPending: boolean;
  };
};

export default function EditSaved({
  editOpen,
  setEditOpen,
  editForm,
  setEditForm,
  editErrors,
  handleEdit,
  editSavedMutation,
}: EditProps) {
  useEffect(() => {
    console.log(editForm.checkSaved);
  }, [editForm]);
  return (
    <Dialog open={editOpen} onOpenChange={setEditOpen}>
      <DialogContent className="rounded-3xl sm:max-w-106">
        <DialogHeader>
          <DialogTitle>Edit Expense</DialogTitle>
          <DialogDescription>Update the expense details.</DialogDescription>
        </DialogHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleEdit(e);
          }}
        >
          <div className="space-y-4 py-4">
            <SavedFormFields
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
              {editSavedMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
