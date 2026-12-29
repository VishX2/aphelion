import Link from "next/link";

export default function NotFound() {
    return (
        <main className="grid min-h-[60vh] place-items-center px-6 text-center">
        <div>
            <h1 className="font-display text-6xl uppercase text-butter">Lost in space</h1>
            <p className="mt-4 text-xl">We couldn&apos;t find that page.</p>
            <Link href="/" className="mt-6 inline-block text-ember underline">
            Back to home
            </Link>
        </div>
        </main>
    );
}