const { createResourceRouter } = require('./resourceRouteFactory');

module.exports = createResourceRouter('auditLog', 'Audit log', {
  actor: true,
});
