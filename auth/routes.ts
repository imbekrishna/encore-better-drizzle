import { api } from "encore.dev/api";
import { toNodeHandler } from "better-auth/node";
import { auth } from './auth';

export const authRoute = api.raw(
    {
        expose: true,
        path: '/api/auth/*path', method: "*"
    }, toNodeHandler(auth)
)