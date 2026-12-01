import { DocsSidebar } from "@/components/docs-sidebar";
import { DocsPager } from "@/components/docs-pager";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:flex lg:gap-12">
      <DocsSidebar />
      <main className="min-w-0 flex-1">
        <article className="docs-prose prose max-w-3xl prose-headings:tracking-tight prose-a:no-underline hover:prose-a:underline">
          {children}
        </article>
        <div className="max-w-3xl">
          <DocsPager />
        </div>
      </main>
    </div>
  );
}
