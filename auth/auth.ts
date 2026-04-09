import { betterAuth } from "better-auth";
import { drizzleDb } from "../db/database";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import * as schema from "../db/schema";

const authSecret = process.env.BETTER_AUTH_SECRET

export const auth = betterAuth({
    database: drizzleAdapter(drizzleDb, {
        schema,
        provider: 'pg'
    }),
    basePath: "/auth",
    secret: authSecret,
    trustedOrigins: [
        "http://localhost:4000",
        "http://127.0.0.1:4000",
        "http://localhost:3000",
    ]
    ,
    emailAndPassword: {
        enabled: true
    }
})
