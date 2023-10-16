import { FastifyInstance } from "fastify"
import { container } from "tsyringe";
import { contactSchema, guardedContactSchema } from "../schemas/contactRequest";
import { ContactService } from "../services/contactService";

const downloadKey = process.env['CONTACTS_DOWNLOAD_KEY']

const contactService = container.resolve(ContactService)

export interface IContactData {
  fullName: string,
  companyName: string,
  email: string
}

export interface IAuthHeaders {
  apikey: string,
}

module.exports = async function (fastify: FastifyInstance) {
    fastify.post<{ Body: IContactData }>('', {
          schema: contactSchema,
      }, async (req, reply) => {
      const data = req.body
      contactService.save(data)
      return reply.code(200).send()
    })
    fastify.get<{ Headers: IAuthHeaders }>('', {
          schema: guardedContactSchema,
      }, async (req, reply) => {
      console.log('req.headers', req.headers)
      const { apikey } = req.headers
      if (apikey !== downloadKey) {
        return reply.code(401).send()
      }
      const file = await contactService.get()
      return file
    })
}


