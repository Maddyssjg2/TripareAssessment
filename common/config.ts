import { config } from 'dotenv';

export const port = Number(process.env.PORT || 3000);
export const temporalAddress = process.env.TEMPORAL_ADDRESS || '127.0.0.1:7233';
export const temporalNamespace = process.env.TEMPORAL_NAMESPACE || 'default';
export const redisUrl = process.env.REDIS_URL || 'redis://127.0.0.1:6379';
export const supplierBaseUrl = process.env.SUPPLIER_BASE_URL || `http://127.0.0.1:${port}`;
