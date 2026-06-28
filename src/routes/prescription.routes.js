const { createResourceRouter } = require('./resourceRouteFactory');

module.exports = createResourceRouter('prescription', 'Prescription', {
  patient: true,
  doctor: true,
  medicalVisit: true,
  items: true,
});
