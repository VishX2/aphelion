"use server";

import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

export async function subscribe(previousState, formData) {
    const email = String(formData.get("email") ?? "").trim().toLowerCase();

    if (!/^\S+@\S+\.\S+$/.test(email)) {
        return { message: "Please enter a valid email." };
    }

    await sql`INSERT INTO subscribers (email) VALUES (${email}) ON CONFLICT (email) DO NOTHING`;
    return { message: "Thanks, you're on the list!" };
}