import { proxyActivities } from '@temporalio/workflow';
import { supplierIds, suppliers } from '../../common/suppliers.js';
import type { Supplier } from '../../common/suppliers.js';
import type { createSaveHotelOffers, getHotelsFromSupplier } from '../redis/index.js';
import { getBestOffers } from './getBestOffers.js';
import type { BestOffer, SupplierResponse } from './getBestOffers.js';

const activities = proxyActivities<{
  getHotelsFromSupplier: typeof getHotelsFromSupplier;
  saveHotelOffers: ReturnType<typeof createSaveHotelOffers>;
}>({
  startToCloseTimeout: '3s',
  scheduleToCloseTimeout: '8s',
  retry: { maximumAttempts: 2 }
});

export interface HotelSearchQuery {
  city: string;
  minPrice?: number;
  maxPrice?: number;
  simulateSupplierBDown?: boolean;
}

interface HotelSearchResult {
  hotels: BestOffer[];
  failedSuppliers: Supplier[];
}

export async function getHotels(query: HotelSearchQuery): Promise<HotelSearchResult> {
  const results = await Promise.allSettled(
    supplierIds.map(supplierId => {
      if (supplierId === 'supplierB' && query.simulateSupplierBDown) {
        return activities.getHotelsFromSupplier(supplierId, query.city, true);
      }
      return activities.getHotelsFromSupplier(supplierId, query.city);
    })
  );

  const supplierResponses: SupplierResponse[] = [];
  const failedSuppliers: Supplier[] = [];

  for (const [index, result] of results.entries()) {
    if (result.status === 'fulfilled') {
      supplierResponses.push(result.value);
    } else {
      failedSuppliers.push(suppliers[supplierIds[index]]);
    }
  }

  if (supplierResponses.length === 0) {
    return { hotels: [], failedSuppliers };
  }

  const bestOffers = getBestOffers(supplierResponses);
  const hotels = await activities.saveHotelOffers(query, bestOffers, failedSuppliers.length > 0);
  return { hotels, failedSuppliers };
}
