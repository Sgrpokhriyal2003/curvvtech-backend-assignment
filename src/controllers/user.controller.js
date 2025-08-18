import jwt from 'jsonwebtoken'
import {createUserService, verifyUserService} from '../services/user.service.js'

export const signup = async(req, res) => {
    const {name, email, password, role} = req.body
    if(!name || !email || !password || !role){
        return res.status(400).json({
            success: false,
            message: 'all fields are required!'
        })
    }

    try{
        await createUserService({name, email, password, role})
        return res.status(201).json({
            success: true,
            message: "User register successfully!"
        })
    }
    catch(err){
        if(err?.code === EMAIL_IN_USE){
            return res.status(409).json({
                success: false,
                message: "Email already in use"
            })
        }
        return res.status(400).json({
            success: false,
            message: "Registration failed!"
        })
    }
}

export const login = async(req, res) => {
    const {email, password} = req.body
    const user = await verifyUserService({email, password})
    if(!user){
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        })
    }

    const token = jwt.sign(
        {name: user.name, role: user.role, email: user.email},
        process.env.JWT_SECRET, {subject: user._id.toString(),expiresIn: "1d"}
    )

    return res.status(200).json({
        success: true,
        token,
        user: {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role
        }
    })

}