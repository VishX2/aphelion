import { neon } from "@neondatabase/serverless";
import { articles } from "../src/data/articles.js";

const sql = neon(process.env.DATABASE_URL);

await sql`
    CREATE TABLE IF NOT EXISTS articles (
        slug    TEXT PRIMARY KEY,
        topic   TEXT NOT NULL,
        title   TEXT NOT NULL,
        summary TEXT NOT NULL,
        image   TEXT NOT NULL,
        body    TEXT[] NOT NULL
    )
    `;

    for (const a of articles) {
    await sql`
        INSERT INTO articles (slug, topic, title, summary, image, body)
        VALUES (${a.slug}, ${a.topic}, ${a.title}, ${a.summary}, ${a.image}, ${a.body})
        ON CONFLICT (slug) DO NOTHING
    `;
}

const rows = await sql`SELECT slug, title FROM articles`;
console.table(rows);