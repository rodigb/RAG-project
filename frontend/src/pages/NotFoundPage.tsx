import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <p className="text-sm font-bold tracking-widest text-brand-700 uppercase dark:text-brand-300">
        404
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-950 dark:text-white">
        Page not found
      </h1>
      <p className="mt-4 text-gray-700 dark:text-gray-300">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-brand-700 px-6 py-3 font-semibold text-white hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700 dark:bg-brand-300 dark:text-brand-950 dark:hover:bg-brand-200 dark:focus-visible:outline-brand-300"
      >
        Return home
      </Link>
    </div>
  );
}
