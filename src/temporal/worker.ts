import { fileURLToPath } from 'node:url';
import { NativeConnection, Worker } from '@temporalio/worker';
import { temporalAddress, temporalNamespace } from '../../common/config.js';
import { TASK_QUEUE } from '../hotel/index.js';
import { createRedisClient, createSaveHotelOffers, getHotelsFromSupplier } from '../redis/index.js';

async function runWorker() {
  const connection = await NativeConnection.connect({ address: temporalAddress });
  const redis = createRedisClient();

  try {
    await redis.connect();
    const worker = await Worker.create({
      connection,
      namespace: temporalNamespace,
      taskQueue: TASK_QUEUE,
      workflowsPath: fileURLToPath(new URL('../hotel/getHotels.js', import.meta.url)),
      activities: {
        getHotelsFromSupplier,
        saveHotelOffers: createSaveHotelOffers(redis)
      }
    });
    await worker.run();
  } finally {
    if (redis.isOpen) redis.destroy();
    await connection.close();
  }
}

runWorker().catch(error => {
  console.error('Hotel worker failed', error);
  process.exitCode = 1;
});
