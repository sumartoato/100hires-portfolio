const { createResourceRouter } = require('./resourceRouteFactory');

module.exports = createResourceRouter('diagnosis', 'Diagnosis', {
  medicalRecord: true,
});
