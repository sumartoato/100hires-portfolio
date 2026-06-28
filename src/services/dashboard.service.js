const dashboardRepository = require('../repositories/dashboard.repository');

const getSummary = () => dashboardRepository.getSummary();

module.exports = { getSummary };
