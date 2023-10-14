import { singleton } from "tsyringe";
import { AnalyticsStreamStorage } from "../storage/analytics-stream-storage";
import { ReadStream } from "fs";

@singleton()
export class AnalyticsService {
  constructor(private storage: AnalyticsStreamStorage) {}
  public async getStream(site: string): Promise<ReadStream> {
    return this.storage.get(site)
  }
}
