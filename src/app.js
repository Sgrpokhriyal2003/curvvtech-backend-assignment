import express from 'express'
import morgan from 'morgan'
import cors from 'cors'
import authRoute from './routes/user.routes.js'
import deviceRoute from './routes/device.routes.js'
import logRoute from './routes/log.routes.js'
import buildRateLimiter from './middlewares/ratelimit.middleware.js'


const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

//health check route
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        ok: true
    })
})

//use global rate-limiter middleware
app.use(buildRateLimiter())

//routes
app.use("/auth", authRoute)
app.use("/devices", deviceRoute)
app.use("/devices", logRoute)

export default app