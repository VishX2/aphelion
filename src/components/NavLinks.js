"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/physics", label: "Physics" },
  { href: "/biology", label: "Biology" },
  { href: "/space", label: "Space" },
];

export default function NavLinks() {
    const pathname = usePathname();

    return (
        <nav className="flex gap-6 text-lg">
        {links.map((link) => (
            <Link
            key={link.href}
            href={link.href}
            className={`border-b-2 pb-1 hover:text-butter ${
                pathname === link.href ? "border-ember" : "border-transparent"
            }`}
            >
            {link.label}
            </Link>
        ))}
        </nav>
    );
}