import express from 'express'
import { authMiddleware } from '../middlewares/auth.middleware.js'
import { validate } from "../middlewares/validate.middleware.js";
import {deviceSchema, deviceUpdateSchema, heartBeatSchema} from '../validators/deviceSchema.js'
import { registerDevice, getAllDevices, updateDevice, deleteDevice, updateHeartBeat } from '../controllers/device.controller.js';

const router = express.Router()

router.post("/", authMiddleware, validate(deviceSchema), registerDevice)
router.get("/", authMiddleware, getAllDevices)
router.patch("/:id", authMiddleware, validate(deviceUpdateSchema), updateDevice)
router.delete("/:id", authMiddleware, deleteDevice)
router.post("/:id/heartbeat", authMiddleware, validate(heartBeatSchema), updateHeartBeat)



export default router