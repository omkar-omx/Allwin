import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv';

dotenv.config();

const databaseUrl = process.env['DATABASE_URL']?.trim();
const sqlHost = process.env['SQL_HOST'];
const sqlPort = process.env['SQL_PORT'] ? parseInt(process.env['SQL_PORT'], 10) : 5432;
const sqlDbName = process.env['SQL_DB_NAME'];
const user = process.env['SQL_ADMIN_USER'] || process.env['SQL_USER'];
const password = process.env['SQL_ADMIN_PASSWORD'] || process.env['SQL_PASSWORD'];
const sslFlag = process.env['SQL_SSL']?.toLowerCase();
const useSsl =
  sslFlag === 'true' ||
  sslFlag === '1' ||
  (sslFlag !== 'false' &&
    sslFlag !== '0' &&
    ((databaseUrl || sqlHost || '').includes('supabase.co') ||
      (databaseUrl || sqlHost || '').includes('supabase.com')));

if (!databaseUrl) {
  if (!sqlHost) throw new Error('DATABASE_URL or SQL_HOST must be set in environment variables.');
  if (!sqlDbName) throw new Error('SQL_DB_NAME must be set in environment variables.');
  if (!user) throw new Error('SQL_ADMIN_USER or SQL_USER must be set in environment variables.');
  if (!password) throw new Error('SQL_ADMIN_PASSWORD or SQL_PASSWORD must be set in environment variables.');
}

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  schemaFilter: ['public'],
  dbCredentials: databaseUrl
    ? {
        url: databaseUrl,
        ssl: useSsl ? 'require' : false,
      }
    : {
        host: sqlHost!,
        port: Number.isFinite(sqlPort) ? sqlPort : 5432,
        user: user!,
        password: password!,
        database: sqlDbName!,
        ssl: useSsl ? { rejectUnauthorized: false } : false,
      },
  verbose: true,
});
