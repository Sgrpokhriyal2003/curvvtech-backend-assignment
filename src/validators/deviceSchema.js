import {z} from 'zod'

export const deviceSchema = z.object({
    name: z.string().min(3),
    type: z.enum(["light", "fan", "ac"]),
    status: z.enum(["active", "inactive"]).optional(),
})

export const deviceUpdateSchema = z.object({
    name: z.string().min(3).optional(),
    type: z.enum(["light", "fan", "ac"]).optional(),
    status: z.enum(["active", "inactive"]).optional(),
})

export const heartBeatSchema = z.object({
    status: z.enum(["active", "inactive"])
})

