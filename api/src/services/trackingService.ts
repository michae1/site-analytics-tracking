import { inject, singleton } from "tsyringe";
import { IStatsStorage } from "../storage/stats-storage-interface";

@singleton()
export class TrackingService {
  constructor(@inject("StatsStorage") private storage: IStatsStorage) {console.log(storage)}
  public async init() {
    await this.storage.init()
  }
  public trackUserRequest(id: string): Promise<void> {
    return this.storage.increment(id)
  }
  public getUserRequests(id: string): Promise<number> {
    return this.storage.getUserStats(id)
  }
}
