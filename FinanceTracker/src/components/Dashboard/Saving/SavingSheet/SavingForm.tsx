import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type FormState = {
  title: string;
  savingAmount: string;
};

type ErrorState = {
  title: string;
  savingAmount: string;
};

export default function SavingFormFields({
  form,
  errors,
  onChange,
}: {
  form: FormState;
  errors: ErrorState;
  onChange: (field: keyof FormState, value: string) => void;
}) {
  return (
    <>
      {/* Title */}
      <div className="space-y-2">
        <Label>Title</Label>
        <Input
          value={form.title}
          onChange={(e) => onChange("title", e.target.value)}
          placeholder="e.g. Grocery"
          maxLength={20}
        />
        {errors.title && <p className="text-sm text-red-500">{errors.title}</p>}
      </div>

      {/* Saving Amount */}
      <div className="space-y-2">
        <Label>Saving Goal</Label>
        <Input
          type="string"
          value={form.savingAmount}
          onChange={(e) => onChange("savingAmount", e.target.value)}
          placeholder="e.g. 500"
        />
        {errors.savingAmount && (
          <p className="text-sm text-red-500">{errors.savingAmount}</p>
        )}
      </div>
    </>
  );
}
