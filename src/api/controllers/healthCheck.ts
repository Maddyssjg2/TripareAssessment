import type { Request, Response } from 'express';
import { statusCodes } from '../../../common/errorMessage.js';
import { supplierHealth } from '../middlewares/helper.js';

export async function getServerHealth(_req: Request, res: Response) {
  const health = await supplierHealth();
  const code = health.status === 'ok' ? statusCodes.success : statusCodes.serviceUnavailable;
  return res.status(code).json(health);
}
