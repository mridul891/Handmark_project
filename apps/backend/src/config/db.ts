import * as schema from "@repo/db/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
	throw new Error("DATABASE_URL is required");
}

const pool = new Pool({
	connectionString: databaseUrl,
});

export const db = drizzle({ client: pool, schema });

export const connectDatabase = async () => {
	const client = await pool.connect();
	client.release();
};

export const closeDatabase = async () => {
	await pool.end();
};
