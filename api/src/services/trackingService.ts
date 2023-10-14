import { singleton } from "tsyringe";
import { StatsSyncStorage } from "../storage/stats-sync-storage";

@singleton()
export class TrackingService {
  constructor(private storage: StatsSyncStorage) {}
  public async init() {
    await this.storage.init()
  }
  public trackUserRequest(id: string): void {
    return this.storage.increment(id)
  }
  public getUserRequests(id: string): number {
    return this.storage.getUserStats(id)
  }
}
