const prisma = require('../config/database');

const getSummary = async () => {
  const [
    users,
    patients,
    doctors,
    appointments,
    medicalRecords,
    prescriptions,
    laboratoryResults,
    radiologyReports,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.patient.count(),
    prisma.doctor.count(),
    prisma.appointment.count(),
    prisma.medicalRecord.count(),
    prisma.prescription.count(),
    prisma.laboratoryResult.count(),
    prisma.radiologyReport.count(),
  ]);

  return {
    users,
    patients,
    doctors,
    appointments,
    medicalRecords,
    prescriptions,
    laboratoryResults,
    radiologyReports,
  };
};

module.exports = { getSummary };
