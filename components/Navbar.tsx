"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { title: "Home", href: "/" },
  { title: "Products", href: "/products" },
  { title: "Tasks", href: "/tasks" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="border-b border-stone-700 bg-stone-900">
      <div
        className="mx-auto flex max-w-6xl flex-wrap
       items-center justify-between gap-4 p-5"
      >
        <Link href="/" className="text-2xl font-bold text-rose-400">
          StyleStore
        </Link>

        <div className="flex flex-wrap gap-5 text-rose-400">
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href + "/"));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-4 py-2 ${
                  isActive
                    ? "bg-rose-600 text-white"
                    : "text-stone-300 hover:bg-stone-800"
                }`}
              >
                {link.title}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
