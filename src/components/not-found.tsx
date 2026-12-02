import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <main className="mx-auto max-w-lg px-5 py-24 text-center">
      <p className="text-sm text-muted">404</p>
      <h1 className="mt-3 font-serif text-4xl text-fg">This page is not in the studio.</h1>
      <Link to="/" className="mt-6 inline-block text-sm text-fg underline-offset-4 hover:underline">
        Back home
      </Link>
    </main>
  );
}
