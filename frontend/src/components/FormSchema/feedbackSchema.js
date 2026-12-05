import { z } from "zod";

export const feedbackSchema = z.object({
    rating: z.coerce.number().min(1, "Select a rating").max(5, "Rating cannot exceed 5"),
    comments: z.string().min(3, "Feedback must contain at least 3 characters")
});