import type { Response } from 'express';
import { statusCodes } from '../../../common/errorMessage.js';
import type { SupplierQueryParams } from '../../../common/schema.js';
import { suppliers } from '../../../common/suppliers.js';
import type { SupplierId } from '../../../common/suppliers.js';
import { supplierCommon } from '../middlewares/helper.js';
import type { QueryHandler, QueryLocals } from '../middlewares/requestValidator.js';

function getSupplierHotels(supplier: SupplierId, res: Response<unknown, QueryLocals<SupplierQueryParams>>) {

  const hotels = supplierCommon(supplier, res.locals.query);
  return res.status(statusCodes.success).json(hotels);
}

export const getSupplierAHotels: QueryHandler<SupplierQueryParams> = (_req, res) => getSupplierHotels('supplierA', res);
export const getSupplierBHotels: QueryHandler<SupplierQueryParams> = (_req, res) => getSupplierHotels('supplierB', res);
