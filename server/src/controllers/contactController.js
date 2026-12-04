import { z } from "zod";
import { ContactMessage } from "../models/ContactMessage.js";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name must be at most 80 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email is too long."),
  topic: z
    .string()
    .trim()
    .max(120, "Topic is too long.")
    .optional()
    .default("General Inquiry"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be at most 2000 characters."),
});

export async function createContactMessage(req, res, next) {
  try {
    const parsed = contactSchema.safeParse(req.body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return res.status(400).json({
        success: false,
        message: firstIssue?.message || "Invalid contact submission.",
      });
    }

    const saved = await ContactMessage.create(parsed.data);

    return res.status(201).json({
      success: true,
      message: "Message received. Thanks for reaching out!",
      data: {
        id: saved._id,
        createdAt: saved.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
}
