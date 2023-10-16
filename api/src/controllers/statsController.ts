import { FastifyInstance } from "fastify"
import { container } from "tsyringe";
import { TrackingService } from "../services/trackingService";

const maxAllowed = Number(process.env['ALLOWED_ANALYTICS_VIEWS'])??0

const trackingService = container.resolve(TrackingService)

module.exports = async function (fastify: FastifyInstance) {
    fastify.get('', async (req) => {
      const userId = req.ip
      const used = await trackingService.getUserRequests(userId)
      return {used, maxAllowed}
    })
}


