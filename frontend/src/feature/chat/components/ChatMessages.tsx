export default function ChatMessages() {
  return (
    <section
      aria-labelledby="messages-heading"
      className="mt-6 flex min-h-64 flex-1 flex-col rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900"
    >
      <h2
        id="messages-heading"
        className="text-sm font-semibold text-gray-700 dark:text-gray-300"
      >
        Messages
      </h2>
      <p className="flex flex-1 items-center justify-center py-8 text-center text-sm text-gray-700 dark:text-gray-300">
        Messages and responses will appear here.
      </p>
    </section>
  );
}
