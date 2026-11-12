import type { ReactNode } from "react";
export function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="font-sans">
      <section className="border-b border-foreground p-6 md:p-12">
        <h1 className="font-display text-6xl leading-none md:text-8xl">{title}</h1>
      </section>
      <section className="max-w-3xl space-y-6 p-6 text-lg md:p-12">{children}</section>
    </main>
  );
}
