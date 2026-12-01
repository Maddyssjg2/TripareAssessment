import type { Response } from 'express';
import { statusCodes } from '../../../common/errorMessage.js';
import type { SupplierQueryParams } from '../../../common/schema.js';
import { supplierBOutageHeader, suppliers } from '../../../common/suppliers.js';
import type { SupplierId } from '../../../common/suppliers.js';
import { supplierCommon } from '../middlewares/helper.js';
import type { QueryHandler, QueryLocals } from '../middlewares/requestValidator.js';

function getSupplierHotels(
  supplier: SupplierId,
  res: Response<unknown, QueryLocals<SupplierQueryParams>>,
  simulateOutage = false
) {
  if (simulateOutage) {
    return res.status(statusCodes.serviceUnavailable).json({ error: `${suppliers[supplier]} is unavailable` });
  }

  const hotels = supplierCommon(supplier, res.locals.query);
  return res.status(statusCodes.success).json(hotels);
}

export const getSupplierAHotels: QueryHandler<SupplierQueryParams> = (_req, res) => getSupplierHotels('supplierA', res);
export const getSupplierBHotels: QueryHandler<SupplierQueryParams> = (req, res) =>
  getSupplierHotels('supplierB', res, req.get(supplierBOutageHeader) === 'true');
