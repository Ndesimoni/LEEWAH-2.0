import { z } from "zod";
import { creditCardTypes, documentVerificationStatus, documentVerificationTypes } from "./constants";

export const schoolSchema = z.object({ 
    name:z.string(),
    region:z.string(),
    category:z.string()
})
export const userVerificationObjectSchema = z.object({
        type: z.enum(["Selfie",...documentVerificationTypes]),
        status: z.enum(documentVerificationStatus)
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
    school:schoolSchema.optional(),
    verifications:userVerificationObjectSchema.array().optional()
})

export const creditCardSchema = z.object({
  number: z.string().refine((val)=>val.split(" ").join("").length === 16).transform((val)=>val.trim().split(" ").join("")),
  exp: z.string().refine((val)=>val.split("/").join("").length === 4).transform((val)=>val.trim().split(" ").join("")),
  code: z.string().min(3).max(4),
  isDefault: z.boolean().optional(),
  type: z.enum(creditCardTypes)}
)
