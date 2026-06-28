const { z } = require('zod');

const idParamSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
});

const emptyQuerySchema = z.object({
  query: z.object({}).passthrough(),
});

const withId = (bodySchema = z.object({}).optional()) =>
  z.object({
    ...idParamSchema.shape,
    body: bodySchema,
    ...emptyQuerySchema.shape,
  });

module.exports = { idParamSchema, emptyQuerySchema, withId };
