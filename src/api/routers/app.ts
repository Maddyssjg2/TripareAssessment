import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import healthCheckRouter from './health.js';
import hotelQueryRouter from './hotels.js';
import supplierQueryRouter from './suppliers.js';

const app = express();

app.use(cors({ origin: '*', exposedHeaders: ['X-Failed-Suppliers'] }));
app.use(express.json());
app.use(morgan('dev'));

app.use(healthCheckRouter);
app.use(hotelQueryRouter);
app.use(supplierQueryRouter);

export default app;
