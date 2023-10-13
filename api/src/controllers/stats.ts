import { FastifyInstance } from "fastify"
import { container } from "tsyringe";
import { TrackingService } from "../services/trackingService";

const trackingService = container.resolve(TrackingService)

module.exports = async function (fastify: FastifyInstance, opts: any) {
    fastify.get('', async (req, reply) => {
      const userId = req.ip
      return {used: trackingService.getUserRequests(userId)}
    })
}


