const queryStringJsonSchema = {
    type: 'object',
    properties: {
        site: { type: 'string' },
    },
    required: ['site']
}

export const analyticsSchema = {
    querystring: queryStringJsonSchema,
}
