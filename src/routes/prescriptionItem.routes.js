const { createResourceRouter } = require('./resourceRouteFactory');

module.exports = createResourceRouter('prescriptionItem', 'Prescription item', {
  prescription: true,
  medicine: true,
});
