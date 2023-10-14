import path from "path";
import { singleton } from "tsyringe";
import {IContactData} from "../controllers/contactController";
import { finished } from 'node:stream/promises';

const dir = process.env['DATA_DIR'] ?? './data'
const filename = 'contacts.csv'

import {writeToStream} from '@fast-csv/format';
import { createWriteStream } from "fs";

@singleton()
export class ContactsStorage {
    protected file: string
    constructor() {
        this.file = path.join(dir, filename)
    }
    public async store(data: IContactData) {
        await finished(
            writeToStream(createWriteStream(this.file, { flags: 'a' }), [data], {includeEndRowDelimiter: true})
                .on('error', (err) => console.error(err))
        )
    }
}
