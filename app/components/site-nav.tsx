import Link from "next/link";
import { navItems } from "@/lib/nav";

export function SiteNav() {
  return (
    <header className="border-b border-mist">
      <nav aria-label="Utama" className="mx-auto flex max-w-5xl flex-wrap items-baseline justify-between gap-x-8 gap-y-2 px-5 py-4">
        <Link href="/" className="font-display text-xl font-bold text-deep">novionics</Link>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="underline-offset-4 hover:underline">{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
