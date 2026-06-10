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

const emptyErrors: ErrorState = {
  title: "",
  category: "",
  amount: "",
};

export default function validateForm(form: FormState): {
  errors: ErrorState;
  hasError: boolean;
} {
  const errors = { ...emptyErrors };
  let hasError = false;

  if (!form.title.trim()) {
    errors.title = "Title is required";
    hasError = true;
  } else if (!/^[a-zA-Z\s]+$/.test(form.title)) {
    errors.title = "Only alphabets and spaces allowed";
    hasError = true;
  }

  if (!form.category) {
    errors.category = "Category is required";
    hasError = true;
  }

  if (!form.amount.trim()) {
    errors.amount = "Amount is required";
    hasError = true;
  } else if (isNaN(Number(form.amount))) {
    errors.amount = "Amount must be a number";
    hasError = true;
  } else if (Number(form.amount) <= 0) {
    errors.amount = "Amount must be greater than 0";
    hasError = true;
  }

  return { errors, hasError };
}
