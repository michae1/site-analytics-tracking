import { FastifyInstance } from "fastify"
import { container } from "tsyringe";
import { AnalyticsService } from "../services/analyticsService";
import { analyticsSchema } from "../schemas/analyticsRequest";

export interface IAnalyticsQuerystring {
    site?: string;
}


const analyticsService = container.resolve(AnalyticsService)

module.exports = async function (fastify: FastifyInstance, opts: any) {
    fastify.get<{ Querystring: IAnalyticsQuerystring }>('', {
            schema: analyticsSchema,
        }, async (req, reply) => {
      const { site } = req.query
      return analyticsService.getStream(site!)
    })
}


