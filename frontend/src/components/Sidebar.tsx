import { useId } from "react";
import { NavLink } from "react-router";

const upcomingSections = ["Documents", "Agents", "Evaluations", "Settings"];

export default function Sidebar() {
  const upcomingId = useId();

  return (
    <nav
      aria-label="Main navigation"
      className="border-b border-gray-200 bg-gray-50 px-4 py-5 md:w-60 md:shrink-0 md:border-r md:border-b-0 dark:border-gray-800 dark:bg-gray-900"
    >
      <p className="px-3 text-lg font-bold tracking-tight text-gray-950 dark:text-white">
        RAG Assistant
      </p>
      <ul className="mt-5 flex flex-wrap gap-1 md:flex-col">
        <li>
          <NavLink
            to="/"
            end
            className="flex min-h-11 items-center rounded-lg bg-brand-100 px-3 font-semibold text-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 md:w-full dark:bg-brand-900 dark:text-brand-100 dark:focus-visible:outline-brand-300"
          >
            Chat
          </NavLink>
        </li>
        {upcomingSections.map((section) => (
          <li key={section}>
            <button
              type="button"
              disabled
              aria-describedby={upcomingId}
              className="min-h-11 cursor-not-allowed rounded-lg px-3 text-left font-medium text-gray-600 md:w-full dark:text-gray-400"
            >
              {section}
            </button>
          </li>
        ))}
      </ul>
      <p
        id={upcomingId}
        className="mt-4 px-3 text-sm text-gray-700 dark:text-gray-300"
      >
        More sections coming soon.
      </p>
    </nav>
  );
}
