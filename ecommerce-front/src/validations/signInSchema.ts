import { z } from "zod";

// Define the checks needed for sign-in.
const signInSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email address is required" })
    .email(),
  password: z.string().min(1, { message: "Password is required" }),
});

// Keep the form type in sync with the schema.
type signInType = z.infer<typeof signInSchema>;

export { signInSchema, type signInType };
