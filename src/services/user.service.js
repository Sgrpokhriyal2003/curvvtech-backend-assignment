import User  from "../models/user.model.js";
import bcrypt from "bcryptjs";

export const createUserService = async({name, email, password, role="user"}) => {
    const existingUser = await User.findOne({ email })
    if(existingUser){
        const err = new Error("Email already exists, try to register with new email or go to login page")
        err.code = 'EMAIL_IN_USE'
        throw err
    }

    const hashPassword = await bcrypt.hash(password, 10)
    await User.create({name, email, password: hashPassword, role})
}

export const verifyUserService = async({email, password}) => {
    const user = await User.findOne({ email })
    if(!user){
        return null
    }

    const ok = await bcrypt.compare(password, user.password)
    if(!ok){
        return null
    }

    return user
}
