"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { docsNav } from "@/lib/site";

function normalize(p: string) {
  return p.endsWith("/") ? p : `${p}/`;
}

export function DocsSidebar() {
  const pathname = normalize(usePathname());
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="space-y-8 text-sm">
      {docsNav.map((section) => (
        <div key={section.title}>
          <h4 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted">{section.title}</h4>
          <ul className="space-y-0.5">
            {section.items.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-1.5 ${
                      active
                        ? "bg-brand-50 font-semibold text-brand-700 dark:bg-brand-900/50 dark:text-brand-200"
                        : "text-muted hover:text-fg"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mb-6 flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium lg:hidden"
        aria-expanded={open}
      >
        {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
        Menu
      </button>
      {open && <div className="mb-8 rounded-xl border border-line bg-surface p-3 lg:hidden">{nav}</div>}
      <aside className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] w-56 shrink-0 overflow-y-auto lg:block">{nav}</aside>
    </>
  );
}
