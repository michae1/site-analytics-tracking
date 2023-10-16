import "reflect-metadata";
import { container } from "tsyringe";
import Fastify, { FastifyInstance } from "fastify";
import dotenv from "dotenv";
import express from "@fastify/express";
import cors from "@fastify/cors";
import { SearchService } from "./services/searchService";
import { TrackingService } from "./services/trackingService";
import { StatsRedisStorage } from "./storage/stats-redis-storage";
import { StatsSyncStorage } from "./storage/stats-sync-storage";

dotenv.config({ path: '.env.local' })

const statsEngine = process.env['STATS_ENGINE']


container.register("StatsStorage", {
  useFactory: () => {
    return statsEngine === "redis"
      ? container.resolve(StatsRedisStorage)
      : container.resolve(StatsSyncStorage)
  },
})



class Exchange {
    static searchService = container.resolve(SearchService)
    static trackingService = container.resolve(TrackingService)
    static server: FastifyInstance
    static async main() {
        console.log('Loading data...')
        await Promise.all([
            Exchange.searchService.init(),
            Exchange.trackingService.init(),
        ])
        console.log('Starting api')

        this.server = Fastify({
            logger: false,
            ajv: {
                customOptions: {
                    coerceTypes: 'array'
                }
            }
        })

        await this.server.register(express)
        await this.server.register(cors)
        this.server.use(require('./controllers/middlewares'))
        this.server.register(require('./controllers/searchController'), { prefix: '/api/search' })
        this.server.register(require('./controllers/analyticsController'), { prefix: '/api/analytics' })
        this.server.register(require('./controllers/statsController'), { prefix: '/api/stats' })
        this.server.register(require('./controllers/contactController'), { prefix: '/api/contact' })

        this.server.listen({ port: 8080 }, (err, address) => {
            if (err) {
                console.error(err)
                process.exit(1)
            }
            console.log(`Server listening at ${address}`)
        })
    }
}

Exchange.main()
