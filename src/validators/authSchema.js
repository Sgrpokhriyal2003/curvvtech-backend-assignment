import {z} from 'zod'

const signupSchema = z.object({
    name: z.string().min(1, 'name is required!'),
    email: z.string().email(),
    password: z.string().min(8, 'password must be at least 8 characters'),
    role: z.enum(["user", "admin"]).optional().default("user")
})

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8)
})

export default {
    signupSchema,
    loginSchema
}