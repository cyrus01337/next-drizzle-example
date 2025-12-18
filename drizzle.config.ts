import { defineConfig } from "drizzle-kit";

import environment from "~/shared/environment";

export default defineConfig({
    schema: "src/server/database/schema.ts",
    out: "src/server/database/migrations/",
    dialect: "postgresql",
    dbCredentials: {
        url: environment.NEONDB_CONNECTION_URL,
    },
    entities: {
        roles: {
            provider: "neon",
        },
    },
});
