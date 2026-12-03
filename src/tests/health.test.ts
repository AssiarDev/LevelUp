import express from 'express';
import request from 'supertest';
import { describe, it, expect } from 'vitest';
import { healthRouter } from '../shared/http/health.ts';

const app = express().use(healthRouter);

describe('GET /health', () => {
  it("responds 200 with { status: 'ok' }", async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
