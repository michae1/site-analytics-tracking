import { container } from "tsyringe"
import { TrackingService } from "../services/trackingService"
import {FastifyRequest} from "fastify";

const trackingService = container.resolve(TrackingService)
const MAX_REQUESTS = 5
const restrictedUrl = '/api/analytics'


module.exports = async function trialMiddleware (req: FastifyRequest, res: any, next: any)  {
    if (!req.url.startsWith(restrictedUrl)) {
        return next()
    }
    const userId = req.ip
    const usedRequests = await trackingService.getUserRequests(userId)
    if (usedRequests >= MAX_REQUESTS) {
        return res.status(402).send("Requests limit exceeded")
    }
    trackingService.trackUserRequest(userId)
    next()
}
