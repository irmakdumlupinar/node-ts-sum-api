import { Router, Request, Response } from 'express';
import { sum } from '../services/sumService';

const router = Router();

/**
 * POST /sumAllOfTheWorld
 * Body: { "first": number, "second": number }
 * Response: { "result": number }
 */
router.post('/sumAllOfTheWorld', (req: Request, res: Response) => {
  const { first, second } = req.body;

  // basic validation
  if (typeof first !== 'number' || typeof second !== 'number') {
    return res.status(400).json({
      error: 'first and second must be numbers'
    });
  }

  const result = sum(first, second);
  return res.json({ result });
});

export default router;
