import rateLimit, { ipKeyGenerator } from "express-rate-limit";

function userAwareKeyGenerator(req, res) {
    return req.user?.id || ipKeyGenerator(req, res)
}

function buildRateLimiter() {
    const windowMs = 60 * 1000
    const max = parseInt(process.env.RATE_LIMIT_PER_MIN || "100", 10)
    return rateLimit({
        windowMs,
        max,
        standardHeaders: true,
        legacyHeaders: false,
        keyGenerator: userAwareKeyGenerator,
        message: {success: false, message: "Too many requests, slow down"}
    })
}

export default buildRateLimiter