import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool, type PoolConfig } from 'pg';
import * as schema from './schema.ts';

declare global {
  var _postgresPool: Pool | undefined;
}

function shouldUseSsl(connectionString?: string, host?: string): boolean {
  const flag = process.env['SQL_SSL']?.toLowerCase();
  if (flag === 'true' || flag === '1') return true;
  if (flag === 'false' || flag === '0') return false;
  const target = connectionString || host || '';
  return (
    target.includes('supabase.co') ||
    target.includes('supabase.com') ||
    target.includes('sslmode=require')
  );
}

export function isSqlConfigured(): boolean {
  if (process.env['DATABASE_URL']?.trim()) {
    return true;
  }
  return Boolean(
    process.env['SQL_HOST'] &&
      process.env['SQL_USER'] &&
      process.env['SQL_PASSWORD'] &&
      process.env['SQL_DB_NAME']
  );
}

function buildPoolConfig(): PoolConfig {
  const connectionString = process.env['DATABASE_URL']?.trim();
  const useSsl = shouldUseSsl(connectionString, process.env['SQL_HOST']);
  const ssl = useSsl ? { rejectUnauthorized: false } : undefined;

  const maxConns = process.env['VERCEL'] ? 2 : 6;

  if (connectionString) {
    return {
      connectionString,
      ssl,
      max: maxConns,
      idleTimeoutMillis: process.env['VERCEL'] ? 4000 : 10000,
      allowExitOnIdle: true,
      connectionTimeoutMillis: 3500,
      query_timeout: 5000,
      statement_timeout: 5000,
      keepAlive: true,
      keepAliveInitialDelayMillis: 5000,
    };
  }

  const parsedPort = process.env['SQL_PORT'] ? parseInt(process.env['SQL_PORT'], 10) : 5432;
  return {
    host: process.env['SQL_HOST'],
    port: Number.isFinite(parsedPort) ? parsedPort : 5432,
    user: process.env['SQL_USER'],
    password: process.env['SQL_PASSWORD'],
    database: process.env['SQL_DB_NAME'],
    ssl,
    max: maxConns,
    idleTimeoutMillis: 10000,
    allowExitOnIdle: true,
    connectionTimeoutMillis: 3500,
    query_timeout: 5000,
    statement_timeout: 5000,
    keepAlive: true,
    keepAliveInitialDelayMillis: 5000,
  };
}

export const createPool = () => {
  if (!global._postgresPool) {
    global._postgresPool = new Pool(buildPoolConfig());

    global._postgresPool.on('error', (err) => {
      console.error('Unexpected error on idle SQL pool client:', err);
    });
  }
  return global._postgresPool;
};

const pool = createPool();
export const db = drizzle(pool, { schema });
