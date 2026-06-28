const express = require('express');

const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const patientRoutes = require('./patient.routes');
const doctorRoutes = require('./doctor.routes');
const appointmentRoutes = require('./appointment.routes');
const medicalRecordRoutes = require('./medicalRecord.routes');
const medicalVisitRoutes = require('./medicalVisit.routes');
const diagnosisRoutes = require('./diagnosis.routes');
const medicineRoutes = require('./medicine.routes');
const prescriptionRoutes = require('./prescription.routes');
const prescriptionItemRoutes = require('./prescriptionItem.routes');
const laboratoryResultRoutes = require('./laboratoryResult.routes');
const radiologyReportRoutes = require('./radiologyReport.routes');
const dashboardRoutes = require('./dashboard.routes');
const auditLogRoutes = require('./auditLog.routes');

const router = express.Router();

router.get('/health', (_req, res) => {
  res.json({
    success: true,
    message: 'API is healthy',
    data: {
      service: 'emr-api',
      uptime: process.uptime(),
    },
  });
});

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/patients', patientRoutes);
router.use('/doctors', doctorRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/medical-records', medicalRecordRoutes);
router.use('/medical-visits', medicalVisitRoutes);
router.use('/diagnoses', diagnosisRoutes);
router.use('/medicines', medicineRoutes);
router.use('/prescriptions', prescriptionRoutes);
router.use('/prescription-items', prescriptionItemRoutes);
router.use('/laboratory-results', laboratoryResultRoutes);
router.use('/radiology-reports', radiologyReportRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/audit-logs', auditLogRoutes);

module.exports = router;
