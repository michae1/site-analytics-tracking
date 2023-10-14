import path from "path";
import { singleton } from "tsyringe";
import { UserStats } from "../models/user";

const { promises: fs } = require("fs");

const dir = process.env['DATA_DIR'] ?? './data'
const filename = 'userStats.json'

@singleton()
export class StatsSyncStorage {
    protected data: UserStats = {}
    protected file: string
    private syncTime = 10000
    constructor() {
        this.file = path.join(dir, filename)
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
    getUserStats(id: string): number {
        return this.data[id] || 0
    }
    increment(id: string): void {
      this.data[id] = (this.data[id] || 0) +1
    }

}
