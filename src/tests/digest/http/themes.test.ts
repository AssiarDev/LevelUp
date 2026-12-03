import express from 'express';
import request from 'supertest';
import { describe, it, expect } from 'vitest';
import type { ThemeRepository } from '../../../modules/digest/application/themeRepository.ts';
import { createThemesRouter } from '../../../modules/digest/http/routes/themesRoute.ts';

const themeRepository: ThemeRepository = {
  findAll: async () => [
    { id: 2, label: 'Conception', defaultPosition: 2 },
    { id: 1, label: 'Architecture', defaultPosition: 1 },
  ],
};

const app = express().use(createThemesRouter(themeRepository));

describe('GET /themes', () => {
  it('responds 200 with the themes sorted by default position', async () => {
    const res = await request(app).get('/themes');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([
      { id: 1, label: 'Architecture', defaultPosition: 1 },
      { id: 2, label: 'Conception', defaultPosition: 2 },
    ]);
  });
});
