import { Router } from 'express';
import { validateParams } from '../middlewares/paramValidator.js';
import { validateSupplierRequest } from '../middlewares/requestValidator.js';
import { getSupplierAHotels, getSupplierBHotels } from '../controllers/supplierQuery.js';

const supplierQueryRouter = Router();
supplierQueryRouter.get('/supplierA/hotels', validateParams, validateSupplierRequest, getSupplierAHotels);
supplierQueryRouter.get('/supplierB/hotels', validateParams, validateSupplierRequest, getSupplierBHotels);

export default supplierQueryRouter;
