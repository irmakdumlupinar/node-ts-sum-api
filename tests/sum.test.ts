import request from 'supertest';
import app from '../src/app';
import { sum } from '../src/services/sumService';

describe('sumService', () => {
  test('adds numbers correctly', () => {
    expect(sum(2, 3)).toBe(5);
  });
});

describe('API', () => {
  test('GET / returns welcome message', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.text).toContain('hoş geldiniz');
  });

  test('POST /sumAllOfTheWorld works', async () => {
    const res = await request(app)
      .post('/sumAllOfTheWorld')
      .send({ first: 5, second: 10 });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 15 });
  });
});
