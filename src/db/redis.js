import { createClient } from 'redis';

let redisClient = null;

export async function getRedisClient() {
  if (!redisClient) {
    const { REDIS_HOST = 'localhost', REDIS_PORT = 6379 } = process.env;

    redisClient = createClient({
      url: `redis://${REDIS_HOST}:${REDIS_PORT}`
    });

    redisClient.on('error', (err) => console.error('Redis Client Error', err));

    try {
      await redisClient.connect();
      console.log('Connected to Redis');
    } catch (err) {
      console.error('Error connecting to Redis', err);
      redisClient = null;
      throw err;
    }
  }
  return redisClient;
}

export const disconnectRedis = async () => {
  if (redisClient) {
    try {
      await redisClient.quit();
      redisClient = null;
      console.log('Redis connection closed');
    } catch (err) {
      console.error('Error closing Redis connection', err);
    }
  }
};

export default getRedisClient;
