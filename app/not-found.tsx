import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center space-y-6 text-center">
      <div className="rounded-full border border-dashed border-slate-300 px-6 py-2 text-xs uppercase tracking-wider text-slate-500">
        404 — Look Not Found
      </div>
      <h1 className="text-3xl font-display font-semibold text-brand">We couldn&apos;t find that page.</h1>
      <p className="max-w-md text-sm text-slate-500">
        The piece you&apos;re seeking might be part of an upcoming drop. Return home to keep exploring our latest arrivals.
      </p>
      <Link href="/" className="btn-primary">
        Back to Home
      </Link>
    </div>
  );
}
