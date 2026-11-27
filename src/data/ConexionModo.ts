import "dotenv/config";
import { execSync } from "node:child_process";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as esquema from "./esquema.js"; 

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Falta DATABASE_URL en .env");

const mode = (process.env.DB_SYNC_MODE ?? "none").toLowerCase().trim();
const pool = new Pool({ connectionString: url });

export const db = drizzle(pool, { schema: esquema });

export async function connectDb() {
    if (mode === "create" || mode === "create-drop") {
        await db.execute(sql`DROP SCHEMA public CASCADE; CREATE SCHEMA public;`);
        execSync("npx drizzle-kit push --force", { stdio: "inherit" });
    } else if (mode === "update") {
        execSync("npx drizzle-kit push", { stdio: "inherit" });
    } else {
        await db.execute(sql`SELECT 1`);
    }
}
export async function disconnectDb() {
    if (mode === "create-drop") {
        await db.execute(sql`DROP SCHEMA public CASCADE; CREATE SCHEMA public;`);
    }
    await pool.end();
}