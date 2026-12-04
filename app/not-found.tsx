import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-5">
      <div className="alfa-eyebrow mx-auto font-mono-code text-[var(--light-primary)]">
        404 · Page Not Found
      </div>
      <h1 className="font-display text-4xl font-semibold text-[var(--text-primary)] sm:text-5xl">
        We couldn&apos;t find that page
      </h1>
      <p className="text-sm leading-6 text-[var(--text-secondary)]">
        The link may have moved during our site upgrade. Explore our 64 MQA-accredited programmes or return to the homepage.
      </p>
      <div className="flex justify-center gap-3 pt-2">
        <Link href="/" className="alfa-btn-primary h-11 px-6 text-sm font-medium">
          Back to Home
        </Link>
        <Link href="/programmes" className="alfa-btn-secondary h-11 px-6 text-sm font-medium">
          Browse Programmes
        </Link>
      </div>
    </div>
  );
}
