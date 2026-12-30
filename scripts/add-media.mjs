import { neon } from "@neondatabase/serverless";

    const sql = neon(process.env.DATABASE_URL);

    await sql`ALTER TABLE articles ADD COLUMN IF NOT EXISTS video TEXT`;
    await sql`ALTER TABLE articles ADD COLUMN IF NOT EXISTS gallery JSONB`;

    const video = ""; // YouTube ID: the part after "v=" in the video's link
    const gallery = [
    { src: "/articles/neutrino-1.jpg", caption: "Write your first caption" },
    { src: "/articles/neutrino-2.jpg", caption: "Write your second caption" },
    ];

    await sql`
    UPDATE articles
    SET video = ${video || null}, gallery = ${JSON.stringify(gallery)}::jsonb
    WHERE slug = 'neutrino-puzzle'
    `;

console.log("Media added");