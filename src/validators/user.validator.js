const { z } = require('zod');

const userBody = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  role: z.enum(['ADMIN', 'DOCTOR', 'NURSE', 'STAFF']).default('STAFF'),
  active: z.boolean().optional(),
});

const createUserSchema = z.object({
  body: userBody,
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

const updateUserSchema = z.object({
  body: userBody.partial(),
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
  query: z.object({}).optional(),
});

module.exports = { createUserSchema, updateUserSchema };
