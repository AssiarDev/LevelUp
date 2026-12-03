import express from 'express';
import request from 'supertest';
import { describe, it, expect } from 'vitest';
import { swaggerRouter } from '../shared/http/swagger.ts';

const app = express().use(swaggerRouter);

describe('GET /api-docs', () => {
  it('serves the Swagger page', async () => {
    const res = await request(app).get('/api-docs/');
    expect(res.status).toBe(200);
    expect(res.text).toContain('swagger-ui');
  });
});
