import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().trim().min(2, "Name is required.").max(120),
  email: z.string().trim().email("Valid email is required.").max(255),
  password: z.string().min(6, "Password must be at least 6 characters.").max(120)
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1)
});

export const projectSchema = z.object({
  name: z.string().trim().min(2).max(160),
  description: z.string().trim().max(1000).optional().default("")
});

export const memberSchema = z.object({
  email: z.string().trim().email()
});

export const taskSchema = z.object({
  title: z.string().trim().min(2).max(180),
  description: z.string().trim().max(2000).optional().default(""),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  priority: z.enum(["Low", "Medium", "High"]),
  assignedTo: z.number().int().positive().nullable().optional()
});

export const statusSchema = z.object({
  status: z.enum(["To Do", "In Progress", "Done"])
});

export function validate(schema, body) {
  const result = schema.safeParse(body);
  if (!result.success) {
    const error = new Error(result.error.errors.map((item) => item.message).join(", "));
    error.status = 400;
    throw error;
  }
  return result.data;
}
