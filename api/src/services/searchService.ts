import { singleton } from "tsyringe";
import { Site } from "../models/site";
import { TrieStorage } from "../storage/trie-storage";

@singleton()
export class SearchService {
  constructor(private storage: TrieStorage) {}
  public async init() {
    await this.storage.init()
  }
  public search(term: string): Site[] {
    // TODO on empty search return top list (?)
    return this.storage.search(term)
  }
}
