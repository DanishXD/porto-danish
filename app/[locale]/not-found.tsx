import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '404 — Page not found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[100svh] items-center px-4 py-24 sm:px-6 lg:px-10">
      <div className="pane mx-auto w-full max-w-2xl font-mono">
        <div className="pane-bar">
          <span>404 / signal lost</span>
          <span className="text-accent-2">route not found</span>
        </div>
        <div className="p-6 sm:p-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-accent">ERR_ROUTE_NOT_FOUND</p>
          <h1 className="mt-5 text-3xl font-medium text-fg sm:text-4xl">
            Page not found
            <span className="mt-2 block text-lg text-fg-muted">Halaman tidak ditemukan</span>
          </h1>
          <p className="mt-5 max-w-prose text-sm leading-7 text-fg-muted">
            That route does not exist in this workspace. / Rute itu tidak ada di workspace ini.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-xs">
            <Link
              href="/"
              className="border border-line bg-bg-elevated px-4 py-2 text-accent hover:border-accent hover:text-fg"
            >
              EN — Back to workspace
            </Link>
            <Link
              href="/id"
              className="border border-line bg-bg-elevated px-4 py-2 text-accent hover:border-accent hover:text-fg"
            >
              ID — Kembali ke workspace
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
