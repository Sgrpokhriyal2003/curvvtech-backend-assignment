import express from 'express'
import { authMiddleware } from '../middlewares/auth.middleware.js'
import { logSchema } from '../validators/logSchema.js'
import { validate } from "../middlewares/validate.middleware.js";
import { createLog, fetchLastTenLogs, aggregateUsage } from '../controllers/log.controller.js';

const router = express.Router()

router.post("/:id/logs", authMiddleware, validate(logSchema), createLog)
router.get("/:id/logs", authMiddleware, fetchLastTenLogs)
router.get("/:id/usage", authMiddleware, aggregateUsage)



export default router