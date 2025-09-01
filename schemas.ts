import { string, z } from "zod";
import { creditCardTypes, documentVerificationStatus, documentVerificationTypes } from "./constants";

export const  schoolSchema = z.object({ 
    id:z.string(),
    name:z.string(),
    region:z.string(),
    category:z.string(),
    location: z.string(),
    rating: z.number(),
    about: z.string(),
    image: z.string(),
    gallery: z.string().array(),
    tags: z.string().array(),
    grades:z.object({
      name:z.string(), 
      semisters:z.object(
        {
          name:z.string(),
         fees:z.object(
          {purpose:z.string(),
           amount:z.number()
          }).array().min(1),
          latestPaymentDate:z.string()
        }).array()
      }).array()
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
    school:z.string().optional(),
    verifications:userVerificationObjectSchema.array().optional(),
    acceptedTerms:z.boolean().optional(                                                                                                                                                                                                                 )
})

export const creditCardSchema = z.object({
  number: z.string().refine((val)=>val.split(" ").join("").length === 16).transform((val)=>val.trim().split(" ").join("")),
  exp: z.string().refine((val)=>val.split("/").join("").length === 4).transform((val)=>val.trim().split(" ").join("")),
  code: z.string().min(3).max(4),
  isDefault: z.boolean().optional(),
  type: z.enum(creditCardTypes)}
)

export const studentFeePaymentSchema = z.object({
  school: z.string(),
  grade: z.string(),
  studentId: z.string(),
  semister: z.string(),
});