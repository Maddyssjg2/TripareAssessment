import type { Supplier } from '../../common/suppliers.js';
import type { SupplierHotelResponse } from './suppliers.js';

export interface SupplierResponse {
    supplier: Supplier;
    hotels: SupplierHotelResponse[];
}

export interface BestOffer {
    name: string;
    price: number;
    supplier: Supplier;
    commissionPct: number;
}

export function getBestOffers(supplierResponses: SupplierResponse[]): BestOffer[] {
    const bestByName = new Map<string, BestOffer>();

    for (const { supplier, hotels } of supplierResponses) {
        for (const hotel of hotels) {
            const name = hotel.name.trim();
            const key = name.toLowerCase();
            const currentBest = bestByName.get(key);

            if (!currentBest || hotel.price < currentBest.price) {
                bestByName.set(key, {
                    name,
                    price: hotel.price,
                    supplier,
                    commissionPct: hotel.commissionPct
                });
            }
        }
    }

    return Array.from(bestByName.values());
}
