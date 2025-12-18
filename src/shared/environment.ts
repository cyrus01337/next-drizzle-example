import { createEnv } from "@t3-oss/env-core";
import { z as zod } from "zod";

export default createEnv({
    client: {
        NEXT_PUBLIC_PROJECT_NAME: zod.string().default("Project"),
    },
    clientPrefix: "NEXT_PUBLIC_",
    emptyStringAsUndefined: true,
    runtimeEnv: process.env,
    server: {
        BETTER_AUTH_SECRET: zod.string().min(32),
        BETTER_AUTH_URL: zod.url(),
        NEONDB_CONNECTION_URL: zod.url(),
    },
});
