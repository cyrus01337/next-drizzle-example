import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";

import database from "~/server/database";

const ONE_MINUTE = 60;

export const auth = betterAuth({
    account: {
        modelName: "accounts",
    },
    database: drizzleAdapter(database.CLIENT, {
        provider: "pg",
    }),
    emailAndPassword: {
        enabled: true,
    },
    plugins: [nextCookies()],
    session: {
        cookieCache: {
            enabled: true,
            maxAge: ONE_MINUTE * 5,
        },
        modelName: "sessions",
    },
    user: {
        modelName: "users",
    },
});
