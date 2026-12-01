import { log } from '@temporalio/activity';
import { createClient } from 'redis';
import { redisUrl } from '../../common/config.js';
import { suppliers } from '../../common/suppliers.js';
import type { SupplierId } from '../../common/suppliers.js';
import { fetchHotelsFromSupplier } from '../hotel/suppliers.js';
import type { BestOffer, SupplierResponse } from '../hotel/getBestOffers.js';
import type { HotelSearchQuery } from '../hotel/index.js';

const SNAPSHOT_TTL_SECONDS = 300;

export function createRedisClient() {
  const client = createClient({ url: redisUrl, disableOfflineQueue: true });
  client.on('error', error => console.error('Redis connection error', error.message));
  return client;
}

export async function getHotelsFromSupplier(
  supplierId: SupplierId,
  city: string,
  simulateOutage = false
): Promise<SupplierResponse> {
    const supplier = suppliers[supplierId];

      try {
        const hotels = await fetchHotelsFromSupplier(supplierId, city, simulateOutage);
        log.info('Fetched supplier hotels', { city, supplier, count: hotels.length });
        return { supplier, hotels };
      } catch (error) {
        log.warn('Supplier request failed', { city, supplier, error: error instanceof Error ? error.message : error });
        throw error;
      }
}

export function createSaveHotelOffers(redis: ReturnType<typeof createRedisClient>) {
  return async function saveHotelOffers(
    { city, minPrice, maxPrice }: HotelSearchQuery,
    hotels: BestOffer[],
    partial: boolean
  ): Promise<BestOffer[]> {
    try {
      const key = partial ? `hotels:${city}:partial` : `hotels:${city}`;
      // Read the results in the same transaction that replaces the snapshot.
      const transaction = redis.multi().del(key);

      if (hotels.length > 0) {
        const offers = hotels.map(hotel => ({ score: hotel.price, value: JSON.stringify(hotel) }));
        transaction.zAdd(key, offers).expire(key, SNAPSHOT_TTL_SECONDS);
      }

      transaction.zRange(key, minPrice ?? '-inf', maxPrice ?? '+inf', { BY: 'SCORE' });
      const members = (await transaction.exec()).at(-1);
      if (!Array.isArray(members)) {
        throw new Error('Redis returned an invalid hotel list');
      }

      return members.map(member => JSON.parse(member) as BestOffer);
    } catch (error) {
      log.error('Could not save hotel offers', { city, error: error instanceof Error ? error.message : error });
      throw error;
    }
  };
}
