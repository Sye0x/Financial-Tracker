type FormState = {
  saved: string;
  checkSaved: string;
  maxSaving: string;
  opt: string;
};

type ErrorState = {
  saved: string;
  checkSaved: string;
  maxSaving: string;
  opt: string;
};

const emptyErrors: ErrorState = {
  saved: "",
  checkSaved: "",
  maxSaving: "",
  opt: "",
};

export default function validateForm(form: FormState): {
  errors: ErrorState;
  hasError: boolean;
} {
  const errors = { ...emptyErrors };
  let hasError = false;
  if (!form.saved.trim()) {
    errors.saved = "Amount is required";
    hasError = true;
  } else if (isNaN(Number(form.saved))) {
    errors.saved = "Amount must be a number";
    hasError = true;
  } else if (Number(form.saved) <= 0) {
    errors.saved = "Amount must be greater than 0";
    hasError = true;
  }

  // extra rule for + , -
  if (form.opt === "-") {
    if (Number(form.saved) > Number(form.checkSaved)) {
      errors.saved = "Cannot subtract more than previous saved amount";
      hasError = true;
    }
  }

  if (form.opt === "+") {
    if (Number(form.maxSaving) < Number(form.checkSaved) + Number(form.saved)) {
      errors.saved = "Cannot add more than total saving goal amount";
      hasError = true;
    }
  }
  return { errors, hasError };
}
