import path from "path";
import { singleton } from "tsyringe";
import { UserStats } from "../models/user";
import { IStatsStorage } from "./stats-storage-interface";
import { Configuration } from "../services/configurationService";

const { promises: fs } = require("fs");

const filename = 'userStats.json'


@singleton()
export class StatsSyncStorage implements IStatsStorage {
    protected data: UserStats = {}
    protected file: string
    private syncTime = 10000
    constructor(private configuration: Configuration) {
        this.file = path.join(configuration.dataDir, filename)
    }
    async init() {
        await this.load()
        this.runSync()
    }
    private runSync() {
      setInterval(async () => {
            const data = JSON.stringify(this.data)
            await fs.writeFile(this.file + '.new', data)
            await fs.copyFile(this.file + '.new', this.file)
        }, this.syncTime)
    }
    protected async load() {
        if (this.file) {
            const exists = await fs.access(this.file, fs.constants.F_OK).then(() => true).catch(() => false)
            if (!exists) {
                console.error("Stats file not found:" + this.file);
            } else {
              const rawData = await fs.readFile(this.file, 'utf-8')
              const data = JSON.parse(rawData)
              this.updateAll(data)
            }

        }
    }
    updateAll(newData: UserStats) {
        this.data = newData
    }
    async getUserStats(id: string): Promise<number> {
        return Promise.resolve(this.data[id] || 0)
    }
    async increment(id: string): Promise<void> {
      this.data[id] = (this.data[id] || 0) + 1
      return Promise.resolve()
    }

}
