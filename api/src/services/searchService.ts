import { singleton } from "tsyringe";
import { Site } from "../models/site";
import { SitesTrieStorage } from "../storage/sites-trie-storage";

@singleton()
export class SearchService {
  constructor(private storage: SitesTrieStorage) {}
  public async init() {
    await this.storage.init()
  }
  public search(term: string): Site[] {
    // TODO on empty search return top list (?)
    return this.storage.search(term)
  }
}
