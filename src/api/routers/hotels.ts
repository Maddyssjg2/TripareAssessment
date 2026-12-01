import { Router } from 'express';
import { validateParams } from '../middlewares/paramValidator.js';
import { validateRequest } from '../middlewares/requestValidator.js';
import { getHotels } from '../controllers/hotelQuery.js';

const hotelQueryRouter = Router();
hotelQueryRouter.get('/api/hotels', validateParams, validateRequest, getHotels);

export default hotelQueryRouter;
