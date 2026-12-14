import { Link, Outlet } from "react-router";

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
        <div className="mx-auto flex max-w-6xl items-center px-5 py-5 sm:px-8">
          <Link
            to="/"
            className="rounded-sm text-lg font-bold tracking-tight text-gray-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700 dark:text-white dark:focus-visible:outline-brand-300"
          >
            <span className="text-brand-700 dark:text-brand-300">RAG</span>{" "}
            Assistant
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-7 text-sm text-gray-700 sm:flex-row sm:items-center sm:justify-between sm:px-8 dark:text-gray-300">
          <p>Answers grounded in your documents.</p>
          <a
            href="https://github.com/rodigb/RAG-project"
            className="w-fit rounded-sm font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700 dark:text-brand-300 dark:decoration-brand-700 dark:hover:text-brand-100 dark:focus-visible:outline-brand-300"
          >
            View on GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
