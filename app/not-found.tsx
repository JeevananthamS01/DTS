import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] flex-col items-center justify-center px-6 pt-28 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-pink">404 · Page not found</p>
      <h1 className="mt-5 text-4xl font-extrabold md:text-6xl">This page went off-script.</h1>
      <p className="mt-5 max-w-lg text-white/65">The page may have moved, or the address may be incorrect.</p>
      <Link href="/" className="btn mt-8">Back to home</Link>
    </section>
  );
}
