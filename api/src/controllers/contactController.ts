import { FastifyInstance } from "fastify"
import { container } from "tsyringe";
import { contactSchema } from "../schemas/contactRequest";
import { ContactService } from "../services/contactService";

const contactService = container.resolve(ContactService)

export interface IContactData {
  fullName: string,
  companyName: string,
  email: string
}

module.exports = async function (fastify: FastifyInstance) {
    fastify.post<{ Body: IContactData }>('', {
          schema: contactSchema,
      }, async (req, reply) => {
      const data = req.body
      contactService.save(data)
      return reply.code(200).send()
    })
}


