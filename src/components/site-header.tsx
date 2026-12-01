import Link from "next/link";
import { BookOpen, GitBranch } from "lucide-react";
import { Logo } from "./logo";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="flex items-center gap-1 text-sm font-medium sm:gap-2">
          <Link href="/#features" className="hidden rounded-lg px-3 py-2 text-muted hover:text-fg sm:block">
            Features
          </Link>
          <Link href="/docs/" className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted hover:text-fg">
            <BookOpen className="h-4 w-4" aria-hidden />
            Docs
          </Link>
          <a
            href={site.repo}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-muted hover:text-fg"
          >
            <GitBranch className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">Source</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
