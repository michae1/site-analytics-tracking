import path from "path";
import { singleton } from "tsyringe";
import {IContactData} from "../controllers/contactController";
import { finished } from 'node:stream/promises';

const filename = 'contacts.csv'

import {writeToStream} from '@fast-csv/format';
import { ReadStream } from "fs";
import { Configuration } from "../services/configurationService";
const { promises: fs, createReadStream, createWriteStream } = require("fs");

@singleton()
export class ContactsStorage {
    protected file: string
    constructor(private configuration: Configuration) {
        this.file = path.join(configuration.dataDir, filename)
    }
    public async store(data: IContactData) {
        await finished(
            writeToStream(createWriteStream(this.file, { flags: 'a' }), [data], {includeEndRowDelimiter: true})
                .on('error', (err: any) => console.error(err))
        )
    }
    async get(): Promise<ReadStream|undefined> {
      const exists = await fs.access(this.file, fs.constants.F_OK).then(() => true).catch(() => false)
      if (!exists) {
        return undefined
      }
      return createReadStream(this.file);
    }
}
