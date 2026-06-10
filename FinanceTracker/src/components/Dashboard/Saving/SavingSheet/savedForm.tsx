import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type FormState = {
  saved: string;
  opt: string;
};

type ErrorState = {
  saved: string;
  opt: string;
};

export default function SavedFormFields({
  form,
  errors,
  onChange,
}: {
  form: FormState;
  errors: ErrorState;
  onChange: (field: keyof FormState, value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <Label>Saving Goal</Label>

      <Input
        type="string"
        onChange={(e) => onChange("saved", e.target.value)}
        placeholder="e.g. 500"
        max={form.opt === "-" ? Number(form.saved) : undefined}
      />

      {errors.saved && <p className="text-sm text-red-500">{errors.saved}</p>}
    </div>
  );
}
