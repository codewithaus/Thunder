import {z} from zod;

// name, age, email, password
export const signupSchema = z.object({
    name:
        z.string()
        .trim()
        .min(3, "Minimum length of name should be 3")
        .max(30, "Maximum length of name should not be greater than 30"),
    age:
        z.number()
        .min(10, "Minimum age should be 10")
        .max(100, "Maximum age should be 100")
        .trim()
        .optional(),
    email: z.preprocess(
        (value)=> typeof value == "string" ? value.trim().toLowerCase():"",
        z.email()
    ),
    password: 
        z.string()
        .min(8)
        .max(20)
        .regex(/[A-Z]/, "Password should contain ateast one capital letter")
        .regex(/[a-z]/, "Password should contain ateast one small letter")
        .regex(/[0-9]/, "Password should contain ateast one number")
        .regex(/[~!`@#$%^&*()_-+=':;|{},.<>?/]/, "Password should contain ateast one special character")
})


export const loginSchema = z.object({
    email: z.preprocess(
        (value)=> typeof value == "string" ? value.trim().toLowerCase():"",
        z.email()
    ),
    password: 
        z.string()
        .min(8)
        .max(20)
        .regex(/[A-Z]/, "Password should contain ateast one capital letter")
        .regex(/[a-z]/, "Password should contain ateast one small letter")
        .regex(/[0-9]/, "Password should contain ateast one number")
        .regex(/[~!`@#$%^&*()_-+=':;|{},.<>?/]/, "Password should contain ateast one special character")
})