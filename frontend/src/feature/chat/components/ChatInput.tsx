import { useId } from "react";

export default function ChatInput() {
  const messageId = useId();
  const hintId = useId();

  return (
    <div className="mt-5">
      <label
        htmlFor={messageId}
        className="mb-2 block text-sm font-semibold text-gray-900 dark:text-gray-100"
      >
        Message
      </label>
      <textarea
        id={messageId}
        rows={3}
        placeholder="Type a message..."
        className="block min-h-24 w-full resize-y rounded-xl border border-gray-300 bg-white p-3 text-gray-950 placeholder:text-gray-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-400 dark:focus-visible:outline-brand-300"
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p id={hintId} className="text-sm text-gray-700 dark:text-gray-300">
          Sending is not available yet.
        </p>
        <button
          type="button"
          disabled
          aria-describedby={hintId}
          className="min-h-11 cursor-not-allowed rounded-lg bg-gray-200 px-5 py-2 font-semibold text-gray-700 dark:bg-gray-800 dark:text-gray-300"
        >
          Send
        </button>
      </div>
    </div>
  );
}
