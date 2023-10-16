import { singleton } from "tsyringe";
import { IStatsStorage } from "./stats-storage-interface";
import { RedisDB } from "../db/redis";

const USERS_STATS_KEY = 'userStats'

@singleton()
export class StatsRedisStorage implements IStatsStorage {
    constructor(private redisDB:RedisDB) {
    }
    async init() {
      return Promise.resolve()
    }
    async getUserStats(id: string): Promise<number> {
        const client = await this.redisDB.getClient()
        const stats = await client.hGet(USERS_STATS_KEY, id) ?? 0
        if (stats === null) {
            await client.hSet(USERS_STATS_KEY, id, 0)
        }
        return Number(stats) || 0;
    }
    async increment(id: string): Promise<void> {
      const client = await this.redisDB.getClient()
      await client.hIncrBy(USERS_STATS_KEY, id, 1)
    }

}
