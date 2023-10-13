import { singleton } from "tsyringe";
import { StreamStorage } from "../storage/stream-storage";
import { ReadStream } from "fs";

@singleton()
export class AnalyticsService {
  constructor(private storage: StreamStorage) {}
  public async getStream(site: string): Promise<ReadStream> {
    return this.storage.get(site)
  }
}
