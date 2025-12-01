import { Client } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { PG_HOST, PG_PORT, PG_USER, PG_PASSWORD, PG_DB } = process.env;

const pgClient = new Client({
  host: PG_HOST,
  port: PG_PORT,
  user: PG_USER,
  password: PG_PASSWORD,
  database: PG_DB
});

export default pgClient;

export const disconnectPostgres = async () => {
  try {
    await pgClient.end();
    console.log('PostgreSQL connection closed');
  } catch (err) {
    console.error('Error closing PostgreSQL connection', err);
  }
};
