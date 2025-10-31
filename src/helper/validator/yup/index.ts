import * as yup from "yup";

yup.setLocale({
  mixed: {
    required: "Required Field",
  },
  string: {
    min: ({ min }) => `Must be at least ${min} characters`,
    email: ({}) => `Must be a valid email`,
  },
});

export { yup };
