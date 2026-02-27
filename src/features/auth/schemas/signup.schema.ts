import {z} from "zod";

export const SignUpSchema = z.object({
    name: z
        .string()
        .nonempty("Name is required")
        .min(2, "Name must be at least 2 characters")
        .max(25, "Name must be less than 25 characters"),
    email: z.string().nonempty("Email is required").pipe(z.email("Invalid email address")),
    password: z.string()
    .nonempty("Password is required")
    .min(8, "Password must be at least 8 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")  
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number") 
    .regex(/[@$!%*?&(),:]/, "Password must contain at least one special character"),
    rePassword: z.string().min(6, "Confirm Password must be at least 6 characters").nonempty("Confirm Password is required"),
    phoneNumber: z.string().nonempty("Phone number is required").regex(/^(\+2)?01[0125][0-9]{8}$/, "Only egyption phone numbers are allowed"),
    terms: z.boolean().refine((value)=>value === true, { 
        error: "You must accept the terms and conditions" }),
}).refine(data => data.password === data.rePassword, {
    path: ["rePassword"],
    error: "Passwords do not match", 
}); 

export type SignUpFormValues = z.infer<typeof SignUpSchema>;