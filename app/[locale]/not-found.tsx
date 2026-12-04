import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '404, page not found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-[70svh] items-center bg-paper">
      <div className="shell py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">404</p>
        <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.4rem,7vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-ink">
          This page is not here.
          <span className="mt-2 block text-xl font-normal text-muted">
            Halaman ini tidak ada.
          </span>
        </h1>
        <p className="mt-6 max-w-md text-[15px] leading-7 text-muted">
          The address does not match any page on this site. Both languages are one click away.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/"
            className="border border-ink bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-paper transition-colors hover:border-accent hover:bg-accent"
          >
            EN, back home
          </Link>
          <Link
            href="/id"
            className="border border-line px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
          >
            ID, kembali
          </Link>
        </div>
      </div>
    </main>
  );
}