import { RedisClientType, createClient } from 'redis'
import { injectable } from 'tsyringe';

@injectable()
export class RedisDB {
  redis?: RedisClientType

  async connect(): Promise<RedisClientType> {
    this.redis = createClient()
    this.redis.on('error', (err: any) => console.log('Redis Client Error', err));
    await this.redis.connect()
    return this.redis;
  }

  async getClient() {
    if (this.redis) {
      return this.redis
    }
    return await this.connect()
  }
}
