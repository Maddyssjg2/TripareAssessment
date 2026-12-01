//Simple Workflow to get hotels from suppliers on user query and return the best offers.

import { randomUUID } from 'node:crypto';
import type { Client } from '@temporalio/client';
import type { getHotels as getHotelsWorkflow, HotelSearchQuery } from './getHotels.ts';

export { getMockHotels, getSupplierHealth } from './suppliers.js';
export type { HotelSearchQuery } from './getHotels.js';
export type { SupplierHotelResponse } from './suppliers.js';

export const TASK_QUEUE = 'hotel-search';

export function getHotels(client: Client, query: HotelSearchQuery) {
  return client.workflow.execute<typeof getHotelsWorkflow>('getHotels', {
    taskQueue: TASK_QUEUE,
    workflowId: `hotel-search-${randomUUID()}`,
    workflowExecutionTimeout: '20s',
    args: [query]
  });
}
