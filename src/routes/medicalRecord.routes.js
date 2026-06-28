const { createResourceRouter } = require('./resourceRouteFactory');

module.exports = createResourceRouter('medicalRecord', 'Medical record', {
  patient: true,
  doctor: true,
  diagnoses: true,
});
