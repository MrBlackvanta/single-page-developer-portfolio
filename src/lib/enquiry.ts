export type Enquiry = {
  name: string;
  email: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const EMPTY_ENQUIRY: Enquiry = { name: "", email: "", message: "" };

export const FIELD_ORDER = ["name", "email", "message"] as const;

const RULES: Record<keyof Enquiry, { empty: string; maxLength: number }> = {
  name: { empty: "Please enter your name", maxLength: 100 },
  email: { empty: "Please enter your email", maxLength: 254 },
  message: { empty: "Please enter a message", maxLength: 2000 },
};

const INVALID_EMAIL = "Sorry, invalid format here";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function findError(field: keyof Enquiry, value: string) {
  const { empty, maxLength } = RULES[field];

  if (!value) return empty;
  if (value.length > maxLength)
    return `Please keep this under ${maxLength} characters`;
  if (field === "email" && !EMAIL_PATTERN.test(value)) return INVALID_EMAIL;
}

export function validateEnquiry(enquiry: Enquiry) {
  const errors: EnquiryErrors = {};

  for (const field of FIELD_ORDER) {
    const error = findError(field, enquiry[field].trim());
    if (error) errors[field] = error;
  }

  return errors;
}
