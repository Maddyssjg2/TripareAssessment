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
    const bestByCityName = new Map<string, BestOffer>();

    for (const { supplier, hotels } of supplierResponses) {
        for (const hotel of hotels) {
            const city = hotel.city.toLowerCase();
            const currentBest = bestByCityName.get(city);

            if (!currentBest || hotel.price < currentBest.price) {
                bestByCityName.set(city, { ...hotel, supplier });
            }
        }
    }

    return Array.from(bestByCityName.values());
}
