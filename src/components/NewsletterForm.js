"use client";

import { useActionState } from "react";
import { subscribe } from "@/app/actions";

export default function NewsletterForm() {
    const [state, formAction, pending] = useActionState(subscribe, { message: "" });

    return (
        <section className="mx-auto max-w-xl px-6 py-16 text-center">
        <h2 className="font-display text-4xl uppercase">Stay in orbit</h2>
        <form action={formAction} className="mt-6 flex gap-3">
            <input
            type="email"
            name="email"
            required
            placeholder="you@example.com"
            aria-label="Email address"
            className="min-w-0 flex-1 rounded-full border border-paper/30 px-5 py-3"
            />
            <button disabled={pending} className="rounded-full bg-ember px-6 py-3 text-night disabled:opacity-60">
            {pending ? "Saving..." : "Subscribe"}
            </button>
        </form>
        <p aria-live="polite" className="mt-3 text-butter">{state.message}</p>
        </section>
    );
}