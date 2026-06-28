const request = require('supertest');
const app = require('../src/app');
const prisma = require('../src/config/database');

describe('health endpoint', () => {
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('returns a healthy response', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.service).toBe('emr-api');
  });
});
