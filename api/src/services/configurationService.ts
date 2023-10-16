import { singleton } from "tsyringe";
const dir = process.env['DATA_DIR'] ?? './data'

export interface IConfiguration {
  dataDir: string
}

@singleton()
export class Configuration implements IConfiguration{
  dataDir = dir
}
