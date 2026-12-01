import { Router } from 'express';
import { listHotels } from '../controllers/suppliers.js';

export const supplierRouter = Router();
supplierRouter.get('/supplierA/hotels', listHotels('supplierA'));
supplierRouter.get('/supplierB/hotels', listHotels('supplierB'));
