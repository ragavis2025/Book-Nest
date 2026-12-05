import { z } from "zod";

export const bookSchema = z.object({
    title: z.string().min(1, "Book title is required"),
    author: z.string().min(1, "Author name is required"),
    category: z.string().min(1, "Category is required"),
    quantity: z.coerce.number().min(1, "Quantity must be at least 1")
});