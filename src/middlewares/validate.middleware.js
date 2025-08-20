export const validate = (schema) => {
    return (req, res, next) => {
        const parseResult = schema.safeParse(req.body)

        if(!parseResult.success){
            // Handle the case where error.errors might be undefined
            const errors = parseResult.error?.errors?.map((err) => ({
                path: err.path?.join('.') || 'unknown',
                message: err.message || 'Validation error'
            })) || [{
                path: 'unknown',
                message: parseResult.error?.message || 'Validation failed'
            }]

            return res.status(400).json({
                success: false,
                message: "validation failed!",
                errors
            })
        }

        req.body = parseResult.data
        next()
    }
}