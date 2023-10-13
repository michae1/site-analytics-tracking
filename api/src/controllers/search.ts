import { FastifyInstance } from "fastify"
import { container } from "tsyringe";
import { SearchService } from "../services/searchService";
import { searchSchema } from "../schemas/searchRequest";

export interface ISearchQuerystring {
    term?: string;
}

const searchService = container.resolve(SearchService)

module.exports = async function (fastify: FastifyInstance, opts: any) {
    fastify.get<{ Querystring: ISearchQuerystring }>('', {
            schema: searchSchema,
        }, async (req, reply) => {
      const { term } = req.query
      return term && searchService.search(term) || []
    })
}


