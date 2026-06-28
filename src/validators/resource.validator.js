const { z } = require('zod');

const stringOrNull = z.string().optional().nullable();
const emailOrNull = z.string().email().optional().nullable();
const dateOrNull = z.coerce.date().optional().nullable();

const schemas = {
  user: z.object({
    email: z.string().email(),
    passwordHash: z.string().optional(),
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    role: z.enum(['ADMIN', 'DOCTOR', 'NURSE', 'STAFF']).default('STAFF'),
    active: z.boolean().optional(),
  }),

  patient: z.object({
    medicalRecordNo: z.string().min(1),
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    dateOfBirth: z.coerce.date(),
    gender: z.enum(['MALE', 'FEMALE', 'OTHER', 'UNKNOWN']).default('UNKNOWN'),
    phone: stringOrNull,
    email: emailOrNull,
    address: stringOrNull,
    emergencyName: stringOrNull,
    emergencyPhone: stringOrNull,
  }),

  doctor: z.object({
    userId: z.number().int().positive().optional().nullable(),
    licenseNo: z.string().min(1),
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    specialty: z.string().min(1),
    phone: stringOrNull,
    email: emailOrNull,
    active: z.boolean().optional(),
  }),

  appointment: z.object({
    patientId: z.number().int().positive(),
    doctorId: z.number().int().positive(),
    startsAt: z.coerce.date(),
    endsAt: dateOrNull,
    reason: stringOrNull,
    status: z.enum(['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).default('SCHEDULED'),
  }),

  medicalRecord: z.object({
    patientId: z.number().int().positive(),
    doctorId: z.number().int().positive().optional().nullable(),
    title: z.string().min(1),
    summary: stringOrNull,
    allergies: stringOrNull,
  }),

  medicalVisit: z.object({
    patientId: z.number().int().positive(),
    doctorId: z.number().int().positive().optional().nullable(),
    medicalRecordId: z.number().int().positive().optional().nullable(),
    chiefComplaint: stringOrNull,
    notes: stringOrNull,
    status: z.enum(['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).default('SCHEDULED'),
    visitedAt: z.coerce.date().optional(),
  }),

  diagnosis: z.object({
    medicalRecordId: z.number().int().positive(),
    code: stringOrNull,
    description: z.string().min(1),
  }),

  medicine: z.object({
    name: z.string().min(1),
    genericName: stringOrNull,
    strength: stringOrNull,
    form: stringOrNull,
  }),

  prescription: z.object({
    patientId: z.number().int().positive(),
    doctorId: z.number().int().positive().optional().nullable(),
    medicalVisitId: z.number().int().positive().optional().nullable(),
    status: z.enum(['ACTIVE', 'COMPLETED', 'CANCELLED']).default('ACTIVE'),
    instructions: stringOrNull,
  }),

  prescriptionItem: z.object({
    prescriptionId: z.number().int().positive(),
    medicineId: z.number().int().positive().optional().nullable(),
    medicineName: z.string().min(1),
    dosage: z.string().min(1),
    frequency: z.string().min(1),
    duration: stringOrNull,
  }),

  laboratoryResult: z.object({
    patientId: z.number().int().positive(),
    doctorId: z.number().int().positive().optional().nullable(),
    medicalVisitId: z.number().int().positive().optional().nullable(),
    testName: z.string().min(1),
    result: stringOrNull,
    unit: stringOrNull,
    referenceRange: stringOrNull,
    status: z.enum(['ORDERED', 'PENDING', 'FINAL', 'CANCELLED']).default('ORDERED'),
    resultedAt: dateOrNull,
  }),

  radiologyReport: z.object({
    patientId: z.number().int().positive(),
    doctorId: z.number().int().positive().optional().nullable(),
    medicalVisitId: z.number().int().positive().optional().nullable(),
    studyType: z.string().min(1),
    findings: stringOrNull,
    impression: stringOrNull,
    status: z.enum(['ORDERED', 'PENDING', 'FINAL', 'CANCELLED']).default('ORDERED'),
    reportedAt: dateOrNull,
  }),

  auditLog: z.object({
    actorId: z.number().int().positive().optional().nullable(),
    action: z.string().min(1),
    entity: z.string().min(1),
    entityId: stringOrNull,
    metadata: z.record(z.unknown()).optional().nullable(),
    ipAddress: stringOrNull,
  }),
};

const createBodySchema = (modelName) =>
  z.object({
    body: schemas[modelName],
    params: z.object({}).optional(),
    query: z.object({}).optional(),
  });

const updateBodySchema = (modelName) =>
  z.object({
    body: schemas[modelName].partial(),
    params: z.object({
      id: z.coerce.number().int().positive(),
    }),
    query: z.object({}).optional(),
  });

const idOnlySchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
  body: z.object({}).optional(),
  query: z.object({}).optional(),
});

module.exports = { createBodySchema, updateBodySchema, idOnlySchema };
