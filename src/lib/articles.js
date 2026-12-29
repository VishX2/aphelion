import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

export async function getArticles(topic) {
    if (topic) {
        return sql`SELECT * FROM articles WHERE LOWER(topic) = ${topic.toLowerCase()}`;
    }
    return sql`SELECT * FROM articles`;
    }

    export async function getArticle(slug) {
    const rows = await sql`SELECT * FROM articles WHERE slug = ${slug}`;
    return rows[0];
}