import jwt from 'jsonwebtoken'

export const authMiddleware = async(req, res, next) => {
    
    const authHeader = req.headers.authorization
    if(!authHeader || !(authHeader.startsWith("Bearer"))){
        return res.status(401).json({
            success: false,
            message: "Unauthorized, Token is not provided"
        })
    }

    try{
        const token = authHeader.split(" ")[1]
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if(!decoded){
            return res.status(401).json({
                success: false,
                message: "Unauthorized!"
            })
        }


        req.user = {
            id: decoded.id,
            name: decoded.name,
            email: decoded.email,
            role: decoded.role
        }
        next()
    }
    catch(error){
        return res.status(400).json({
            success: false,
            message: "invalid or expired token!"
        })
    }
}