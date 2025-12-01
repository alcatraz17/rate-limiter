import express, { json } from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv';

dotenv.config();

import router from './src/routes/test.js';
import { getRedisClient, disconnectRedis } from './src/db/redis.js';
import pgClient, { disconnectPostgres } from './src/db/postgres.js';

const app = express();

app.use(json());
app.use(cors());

app.get('/healthCheck', (req, res) => {
  console.log(req);
  return res.status(200).json({
    data: [],
    message: 'Running'
  });
});

app.use('/api', router);

try {
  await getRedisClient();
  await pgClient.connect();
  console.log('Connected to PostgreSQL database');
} catch (err) {
  console.error('Error during initial database connections', err);
  process.exit(1);
}

const server = app.listen(3030, () => {
  console.log('App running on port 3030');
});

// Graceful shutdown
process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

async function gracefulShutdown() {
  console.log('Shutting down gracefully...');

  server.close(async () => {
    console.log('HTTP server closed');
    await disconnectRedis();
    await disconnectPostgres();
    process.exit(0);
  });

  // Force close after 10s
  setTimeout(() => {
    console.error('Forcing shutdown');
    process.exit(1);
  }, 10000);
}
