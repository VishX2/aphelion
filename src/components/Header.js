import Link from "next/link";
import NavLinks from "./NavLinks";

export default function Header() {
    return (
        <header className="border-b border-paper/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
            <Link href="/" className="flex items-center gap-3">
                <span className="relative size-8 rounded-full border-2 border-butter">
                    <span className="absolute -right-1 top-0 size-3 rounded-full bg-ember" />
                </span>
                <span className="font-display text-2xl uppercase">Aphelion</span>
            </Link>
            <NavLinks />
        </div>
        </header>
    );
}