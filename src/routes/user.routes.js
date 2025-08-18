import express  from "express"; 
import { validate } from "../middlewares/validate.middleware.js";
import { signupSchema, loginSchema } from "../validators/authSchema.js";
import { signup, login } from "../controllers/user.controller.js";

const router = express.Router()

router.post("/signup", validate(signupSchema), signup)
router.post("/login", validate(loginSchema), login)


export default router