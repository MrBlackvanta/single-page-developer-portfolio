import { describe, expect, it } from "vite-plus/test";
import { EMPTY_ENQUIRY, validateEnquiry } from "./enquiry";

const enquiry = {
  name: "Jane Appleseed",
  email: "jane@example.com",
  message: "Hello",
};

describe("validateEnquiry", () => {
  it("accepts a complete enquiry", () => {
    expect(validateEnquiry(enquiry)).toEqual({});
  });

  it("asks for every field that is empty", () => {
    expect(validateEnquiry(EMPTY_ENQUIRY)).toEqual({
      name: "Please enter your name",
      email: "Please enter your email",
      message: "Please enter a message",
    });
  });

  it("treats spaces as empty", () => {
    expect(validateEnquiry({ ...enquiry, message: "  \n " })).toEqual({
      message: "Please enter a message",
    });
  });

  it.each([
    "jane",
    "jane@",
    "@example.com",
    "jane@example",
    "jane@example.",
    "a b@example.com",
  ])("rejects %s as an email", (email) => {
    expect(validateEnquiry({ ...enquiry, email })).toEqual({
      email: "Sorry, invalid format here",
    });
  });

  it("forgives spaces pasted around an email", () => {
    expect(
      validateEnquiry({ ...enquiry, email: " jane@example.com " }),
    ).toEqual({});
  });

  it.each([
    ["name", 100],
    ["message", 2000],
  ] as const)("limits the %s to what the mailer accepts", (field, limit) => {
    expect(validateEnquiry({ ...enquiry, [field]: "x".repeat(limit) })).toEqual(
      {},
    );
    expect(
      validateEnquiry({ ...enquiry, [field]: "x".repeat(limit + 1) }),
    ).toEqual({ [field]: `Please keep this under ${limit} characters` });
  });
});
