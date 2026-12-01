import { supplierIds, suppliers } from '../../common/suppliers.js';
import type { Supplier } from '../../common/suppliers.js';
import { getBestOffers } from './getBestOffers.js';
import type { BestOffer , SupplierResponse } from './getBestOffers.js';
import { fetchHotelsFromSupplier } from './suppliers.js';

export interface HotelSearchQuery {
  city: string;
  minPrice?: number;
  maxPrice?: number;
}

interface HotelSearchResult {
  hotels: BestOffer[];
  failedSuppliers: Supplier[];
}

export async function getHotels(query: HotelSearchQuery): Promise<HotelSearchResult> {

    const results = await Promise.allSettled(supplierIds.map(supplierId => fetchHotelsFromSupplier(supplierId, query.city)));

    const supplierResponses: SupplierResponse[] = [];
    const failedSuppliers: Supplier[] = [];

    for (const [index, result] of results.entries()) {
        const supplierId = supplierIds[index];
        const supplierName = suppliers[supplierId];

        if (result.status === 'fulfilled') {
            supplierResponses.push({ supplier: supplierName, hotels: result.value });
        }
        else {
            failedSuppliers.push(supplierName);
        }
    }

    const hotels = getBestOffers(supplierResponses);
    return { hotels, failedSuppliers };
}
