import { singleton } from "tsyringe";
import { SyncStorage } from "../storage/sync-storage";

@singleton()
export class TrackingService {
  constructor(private storage: SyncStorage) {}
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
