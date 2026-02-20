import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';

export const app = express();
app.use(helmet());
app.use(morgan('combined'));
app.use(express.json());

app.get('/health', (req, res) => {
  return res.json({ status: 'OK' });
});
