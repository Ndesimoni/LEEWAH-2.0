import { z } from "zod";

export const schoolSchema = z.object({ 
    name:z.string(),
    region:z.string(),
    category:z.string()
})

export const userSchema = z.object({
    id:z.string(),
    email:z.string().email().toLowerCase(),
    phone:z.string().min(9).optional(),
    name:z.string().min(8),
    password:z.string().min(8).optional(), 
    profilePicture:z.string().optional(), 
    gender:z.enum(["m", "f"]).optional(),
    dateOfBirth:z.string().optional(),
    student:z.object({
        id:z.string(),
        grade:z.string()
    }).optional(),
    school:schoolSchema.optional()
})
