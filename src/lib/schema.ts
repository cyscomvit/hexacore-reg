import { z } from "zod";

export const registerSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters").max(100),
  registrationNumber: z.string().min(8, "Registration number must be at least 8 characters").max(20),
  email: z.string().email("Invalid email address"),
  phoneNumber: z.string().min(10, "Phone number must be at least 10 digits").max(15),
  college: z.string().min(2, "College name must be at least 2 characters").max(100),
  isVitStudent: z.enum(["yes", "no"], {
    message: "Please select whether you are from VIT"
  }),
  termsAccepted: z.literal(true, {
    message: "You must agree to the terms and conditions"
  }),
  turnstileToken: z.string().min(1, "Please complete the CAPTCHA"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
