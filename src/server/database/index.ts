import { drizzle } from "drizzle-orm/node-postgres";
import environment from "~/shared/environment";
import * as schema from "~/server/database/schema";

const CLIENT = drizzle(environment.NEONDB_CONNECTION_URL, { schema });

export default {
    CLIENT,
};
