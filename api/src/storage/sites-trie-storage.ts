import path from "path";
import TrieSearch from 'trie-search';
import { Site } from "../models/site";
import { singleton } from "tsyringe";
import { Configuration } from "../services/configurationService";

const { promises: fs } = require("fs");

const filename = 'data.json'

@singleton()
export class SitesTrieStorage {
    protected data: Site[] = []
    protected file: string
    private trie = new TrieSearch<Site>('domain')
    constructor(private configuration: Configuration) {
        this.file = path.join(configuration.dataDir, filename)
    }

    async init() {
        await this.load()
    }
    protected async load() {
        if (this.file) {
            const exists = await fs.access(this.file, fs.constants.F_OK).then(() => true).catch(() => false)
            if (!exists) {
                throw Error("Data file not found:" + this.file);
            }
            const rawData = await fs.readFile(this.file, 'utf-8')
            const data = JSON.parse(rawData)
            this.update(data)
        }
    }
    update(newData: Site[]) {
        this.trie.addAll(newData)
        this.data = newData
    }
    get(): Site[] {
        return this.data
    }
    search(term: string) {
        return this.trie.search(term,  undefined, 10)
    }
}
