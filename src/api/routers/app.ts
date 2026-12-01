import express from 'express';
import type { Client } from '@temporalio/client';
import { createHotelsRouter } from '../routers/hotels.js';
import { supplierRouter } from '../routers/suppliers.js';
import { healthRouter } from '../routers/health.js';

export function createApp(client: Client) {
  const app = express();
  app.use('/api', createHotelsRouter(client));
  app.use(supplierRouter);
  app.use(healthRouter);
  return app;
}
