import { Router } from 'express';
import redisClient from '../db/redis.js';

const router = Router({ mergeParams: true });

router.get('/test', (req, res) => {
  return res.sendStatus(201);
});

router.post('/redis-test', async (req, res) => {
  const { key, value } = req.body;
  try {
    await redisClient.set(key, value);
    const storedValue = await redisClient.get(key);
    return res.status(200).json({
      data: { key, value: storedValue },
      message: 'Key-Value pair stored and retrieved successfully from Redis'
    });
  } catch (error) {
    console.error('Error interacting with Redis:', error);
    return res.status(500).json({
      data: null,
      message: 'Internal Server Error'
    });
  }
});

router.get('/redis-test/:key', async (req, res) => {
  const { key } = req.params;
  try {
    const value = await redisClient.get(key);
    if (value === null) {
      return res.status(404).json({
        data: null,
        message: 'Key not found in Redis'
      });
    }
    return res.status(200).json({
      data: { key, value },
      message: 'Key-Value pair retrieved successfully from Redis'
    });
  } catch (error) {
    console.error('Error retrieving from Redis:', error);
    return res.status(500).json({
      data: null,
      message: 'Internal Server Error'
    });
  }
});

export default router;
