const { createResourceRouter } = require('./resourceRouteFactory');

module.exports = createResourceRouter('medicalVisit', 'Medical visit', {
  patient: true,
  doctor: true,
  medicalRecord: true,
});
