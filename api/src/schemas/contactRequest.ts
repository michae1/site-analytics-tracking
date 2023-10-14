const contactBodyJsonSchema = {
    type: 'object',
    properties: {
        fullName: { type: 'string' },
        companyName: { type: 'string' },
        email: { type: 'string', format: 'email' },
    },
    required: ['fullName', 'companyName', 'email']
}

export const contactSchema = {
    body: contactBodyJsonSchema,
}
