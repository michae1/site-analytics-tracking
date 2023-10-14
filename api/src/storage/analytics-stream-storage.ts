import { ReadStream } from "fs";
import path from "path";
import { singleton } from "tsyringe";

const { promises: fs, createReadStream } = require("fs");

const dir = process.env['DATA_DIR'] ?? './data'


@singleton()
export class AnalyticsStreamStorage {
    async get(site: string): Promise<ReadStream> {
      const filePath = path.join(dir, "analytics", `${site}.json`)
      const exists = await fs.access(filePath, fs.constants.F_OK).then(() => true).catch(() => false)
      if (!exists) {
        const defaultFilePath = path.join(dir, "analytics", `default.json`)
        return createReadStream(defaultFilePath);
      }
      return createReadStream(filePath);
    }
}
