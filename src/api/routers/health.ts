import { Router } from 'express';
import { getServerHealth } from '../controllers/healthCheck.js';

const healthCheckRouter = Router();
healthCheckRouter.get('/health', getServerHealth);

export default healthCheckRouter;
