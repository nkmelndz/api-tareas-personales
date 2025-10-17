import { Pool } from 'pg';

const {
  DB_HOST,
  DB_PORT,
  DB_USER,
  DB_PASSWORD,
  DB_NAME,
} = process.env;

let pool = null;

export function getPool() {
  if (!DB_HOST || !DB_USER || !DB_NAME) {
    return null; // Sin config, no usar PG
  }
  if (!pool) {
    pool = new Pool({
      host: DB_HOST,
      port: DB_PORT ? Number(DB_PORT) : 5432,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
    });
  }
  return pool;
}
