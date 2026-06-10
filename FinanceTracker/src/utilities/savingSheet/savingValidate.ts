type FormState = {
  title: string;
  savingAmount: string;
};

type ErrorState = {
  title: string;
  savingAmount: string;
};

const emptyErrors: ErrorState = {
  title: "",
  savingAmount: "",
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

  if (!form.savingAmount.trim()) {
    errors.savingAmount = "Amount is required";
    hasError = true;
  } else if (isNaN(Number(form.savingAmount))) {
    errors.savingAmount = "Amount must be a number";
    hasError = true;
  } else if (Number(form.savingAmount) <= 0) {
    errors.savingAmount = "Amount must be greater than 0";
    hasError = true;
  }

  return { errors, hasError };
}
