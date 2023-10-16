import "reflect-metadata";
import { describe, expect, test } from '@jest/globals';
import { container } from "tsyringe";
import { SearchService } from "../services/searchService";
import { Configuration } from "../services/configurationService";


describe('search tests', () => {
    let searchSvc: SearchService;
    beforeAll(async () => {
      const configuration = container.resolve(Configuration)
      configuration.dataDir = './src/tests/mocks'
      searchSvc = container.resolve(SearchService)
      await searchSvc.init()

    })
    test('Find one instance', async () => {
        const results = searchSvc.search("appl")
        expect(results.length).toEqual(1)
        expect(results[0]).toEqual({"domain": "apple.com", "icon": "some3", "name": "Apple"})
    });
    test('Find instance group', async () => {
        const results = searchSvc.search("xe")
        console.log(results)
        expect(results.length).toEqual(2)
        expect(results.map(x=>x.name)).toEqual(["XE", "Xenoss"])
    });
});
