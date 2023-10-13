const queryStringJsonSchema = {
    type: 'object',
    properties: {
        term: { type: 'string' },
    },
    required: ['term']
}

export const searchSchema = {
    querystring: queryStringJsonSchema,
}
