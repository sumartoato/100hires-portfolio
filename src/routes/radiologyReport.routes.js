const { createResourceRouter } = require('./resourceRouteFactory');

module.exports = createResourceRouter('radiologyReport', 'Radiology report', {
  patient: true,
  doctor: true,
  medicalVisit: true,
});
