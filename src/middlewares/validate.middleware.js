export const validate = (schema) => {
    return (req, res, next) => {
        const parseResult = schema.safeParse(req.body)

        if(!parseResult.success){
            const errors = parseResult.error.errors.map((err) => ({
                path: err.path.join('.'),
                message: err.message
            }))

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