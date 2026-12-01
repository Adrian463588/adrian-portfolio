import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[calc(100svh-69px)] max-w-[1280px] items-center px-6 py-4">
      <section aria-labelledby="missing-page-title" className="w-fit bg-background p-4 text-foreground">
        <h1 className="font-display text-6xl leading-none tracking-[-0.04em]">
          404
        </h1>
        <h2 id="missing-page-title" className="mt-3 font-display text-2xl font-semibold">Page not found.</h2>
        <p className="mt-2 text-muted">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link
          href="/"
          className="active-press mt-4 inline-flex min-h-[44px] items-center rounded-full bg-foreground px-5 text-sm font-semibold text-background transition-colors hover:bg-accent motion-reduce:transition-none"
        >
          Back to home
        </Link>
      </section>
    </div>
  );
}
