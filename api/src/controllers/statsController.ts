import { FastifyInstance } from "fastify"
import { container } from "tsyringe";
import { TrackingService } from "../services/trackingService";

const trackingService = container.resolve(TrackingService)

module.exports = async function (fastify: FastifyInstance) {
    fastify.get('', async (req) => {
      const userId = req.ip
      return {used: trackingService.getUserRequests(userId)}
    })
}


