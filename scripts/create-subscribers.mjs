import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

await sql`
    CREATE TABLE IF NOT EXISTS subscribers (
        email      TEXT PRIMARY KEY,
        created_at TIMESTAMPTZ DEFAULT now()
    )
    `;

console.log("Table ready");