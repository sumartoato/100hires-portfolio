const { createResourceRouter } = require('./resourceRouteFactory');

module.exports = createResourceRouter('doctor', 'Doctor', { user: true });
