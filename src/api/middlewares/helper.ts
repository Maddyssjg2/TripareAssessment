import { Client, Connection } from '@temporalio/client';
import { temporalAddress, temporalNamespace } from '../../../common/config.js';
import type { SupplierId } from '../../../common/suppliers.js';
import type { SupplierQueryParams } from '../../../common/schema.js';
import { getHotels, getMockHotels } from '../../hotel/index.js';
import type { HotelSearchQuery } from '../../hotel/index.js';

export { getSupplierHealth as supplierHealth } from '../../hotel/index.js';

const connection = Connection.lazy({ address: temporalAddress });
const client = new Client({ connection, namespace: temporalNamespace });

export function hotelCommon(query: HotelSearchQuery) {
  return connection.withDeadline(Date.now() + 25000, () => getHotels(client, query));
}

export function supplierCommon(supplier: SupplierId, { city }: SupplierQueryParams) {
  return getMockHotels(supplier, city);
}
