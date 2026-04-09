import { SQLDatabase } from "encore.dev/storage/sqldb";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema";


export const db = new SQLDatabase("my-auth", {
    migrations: {
        path: 'migrations',
        source: 'drizzle'
    }
});

export const pool = new Pool({
    connectionString: db.connectionString
})

export const drizzleDb = drizzle(pool, { schema });
