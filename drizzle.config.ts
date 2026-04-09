import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';
import { db } from './db/database';

export default defineConfig({
  out: './db/migrations',
  schema: './db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: db.connectionString
  }
});
