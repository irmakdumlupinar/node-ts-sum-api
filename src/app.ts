import express, { Request, Response } from 'express';
import sumRouter from './routes/sum';

const app = express();

// JSON body okuyabilmek için
app.use(express.json());

// BaseUrl: http://127.0.0.1:3000/
app.get('/', (req: Request, res: Response) => {
  res.send('Node.js + TypeScript API\'ye hoş geldiniz!');
});

// /sumAllOfTheWorld endpointini kullan
app.use('/', sumRouter);

export default app;
