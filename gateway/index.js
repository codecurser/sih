import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import weatherRouter from './routes/weather.js';
import marketRouter from './routes/market.js';
import authRouter from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/healthcheck', (_req, res) => res.json({ status: 'ok' }));
app.use('/weather', weatherRouter);
app.use('/market', marketRouter);
app.use('/auth', authRouter);

app.listen(PORT, () => {
  console.log(`Gateway listening on http://0.0.0.0:${PORT}`);
});
