const { createResourceRouter } = require('./resourceRouteFactory');

module.exports = createResourceRouter('laboratoryResult', 'Laboratory result', {
  patient: true,
  doctor: true,
  medicalVisit: true,
});
