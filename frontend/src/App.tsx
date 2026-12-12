/**
 * Placeholder app shell. Replace with real pages once routing and the
 * home page content are decided (see AGENTS.md).
 */
export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-gray-200 dark:border-gray-800">
        <div className="mx-auto flex max-w-5xl items-center px-4 py-3">
          <span className="font-semibold text-brand-700 dark:text-brand-300">
            RAG Assistant
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-4 px-4 py-16">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Ask questions about your documents
        </h1>
        <p className="max-w-prose text-gray-700 dark:text-gray-300">
          Frontend scaffold is ready. Pages and features will be built here.
        </p>
      </main>
    </div>
  );
}
