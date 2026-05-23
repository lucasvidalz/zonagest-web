"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { href: string; label: string };

export function AppNav({ items }: { items: readonly NavItem[] }) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/admin" || href === "/worker") {
      return pathname === href;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <nav className="mx-auto mt-3 flex max-w-5xl gap-2 overflow-x-auto pb-1">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
            isActive(item.href)
              ? "bg-teal-600 text-white"
              : "bg-slate-100 text-slate-700 hover:bg-teal-50 hover:text-teal-800"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
