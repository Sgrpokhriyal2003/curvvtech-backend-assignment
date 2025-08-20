import {z} from 'zod'

export const logSchema = z.object({
    event: z.string().min(2),
    value: z.number()
})


