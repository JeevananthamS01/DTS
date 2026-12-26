"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[60svh] flex-col items-center justify-center px-6 pt-24 text-center">
      <h1 className="text-3xl font-extrabold md:text-5xl">Something went wrong.</h1>
      <p className="mt-4 text-white/65">Please try loading this page again.</p>
      <button type="button" className="btn mt-8" onClick={() => reset()}>Try again</button>
    </section>
  );
}
