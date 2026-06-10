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

type FormState = {
  title: string;
  category: string;
  amount: string;
};

type ErrorState = {
  title: string;
  category: string;
  amount: string;
};

export default function ExpenseFormFields({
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

      {/* Category */}
      <div className="space-y-2">
        <Label>Category</Label>
        <Select
          value={form.category}
          onValueChange={(value) => onChange("category", value)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="Food">Food</SelectItem>
              <SelectItem value="Transport">Transport</SelectItem>
              <SelectItem value="Entertainment">Entertainment</SelectItem>
              <SelectItem value="Shopping">Shopping</SelectItem>
              <SelectItem value="Rent">Rent</SelectItem>
              <SelectItem value="Bills">Bills</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        {errors.category && (
          <p className="text-sm text-red-500">{errors.category}</p>
        )}
      </div>

      {/* Amount */}
      <div className="space-y-2">
        <Label>Amount</Label>
        <Input
          type="string"
          value={form.amount}
          onChange={(e) => onChange("amount", e.target.value)}
          placeholder="e.g. 500"
        />
        {errors.amount && (
          <p className="text-sm text-red-500">{errors.amount}</p>
        )}
      </div>
    </>
  );
}
