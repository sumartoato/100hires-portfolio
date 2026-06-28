const { createResourceRouter } = require('./resourceRouteFactory');

module.exports = createResourceRouter('appointment', 'Appointment', {
  patient: true,
  doctor: true,
});
