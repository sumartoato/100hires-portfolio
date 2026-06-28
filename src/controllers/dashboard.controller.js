const dashboardService = require('../services/dashboard.service');
const { success } = require('../helpers/apiResponse');

const summary = async (_req, res, next) => {
  try {
    const data = await dashboardService.getSummary();
    return success(res, data, 'Dashboard summary');
  } catch (error) {
    return next(error);
  }
};

module.exports = { summary };
