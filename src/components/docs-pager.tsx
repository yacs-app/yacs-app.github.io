"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { docsFlat } from "@/lib/site";

export function DocsPager() {
  const raw = usePathname();
  const pathname = raw.endsWith("/") ? raw : `${raw}/`;
  const i = docsFlat.findIndex((d) => d.href === pathname);
  if (i === -1) return null;
  const prev = docsFlat[i - 1];
  const next = docsFlat[i + 1];

  return (
    <div className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
      {prev ? (
        <Link href={prev.href} className="group rounded-xl border border-line p-4 hover:border-brand-400">
          <span className="flex items-center gap-1 text-xs text-muted">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Previous
          </span>
          <span className="mt-1 block font-semibold">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.href} className="group rounded-xl border border-line p-4 text-right hover:border-brand-400">
          <span className="flex items-center justify-end gap-1 text-xs text-muted">
            Next <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </span>
          <span className="mt-1 block font-semibold">{next.title}</span>
        </Link>
      )}
    </div>
  );
}
