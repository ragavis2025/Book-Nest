import {z} from "zod";
export const studentRegisterSchema = z.object({
    name: z.string().min(3, "Name must contain at least 3 characters"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must contain at least 8 characters"),
    phone: z.string().length(10, "Phone number must contain 10 digits")

})