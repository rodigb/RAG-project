import { useId } from "react";
import { NavLink } from "react-router";

import { AgentsIcon } from "@/assets/icons/AgentsIcon";
import { ChatIcon } from "@/assets/icons/ChatIcon";
import { DocumentsIcon } from "@/assets/icons/DocumentsIcon";
import { EvaluationsIcon } from "@/assets/icons/EvaluationsIcon";
import { SettingsIcon } from "@/assets/icons/SettingsIcon";

const availableSections = [
  { label: "Chat", icon: ChatIcon, to: "/" },
  { label: "Knowledge Base", icon: DocumentsIcon, to: "/knowledge-base" },
];

const upcomingSections = [
  {
    label: "Agents",
    icon: AgentsIcon,
  },
  {
    label: "Evaluations",
    icon: EvaluationsIcon,
  },
  {
    label: "Settings",
    icon: SettingsIcon,
  },
];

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
        {availableSections.map((section) => {
          const Icon = section.icon;
          return (
            <li key={section.label}>
              <NavLink
                to={section.to}
                end
                className={({ isActive }) =>
                  isActive
                    ? "flex min-h-11 items-center gap-3 rounded-lg bg-brand-100 px-3 font-semibold text-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 md:w-full dark:bg-brand-900 dark:text-brand-100 dark:focus-visible:outline-brand-300"
                    : "flex min-h-11 items-center gap-3 rounded-lg px-3 font-medium text-gray-700 hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 md:w-full dark:text-gray-300 dark:hover:bg-gray-800 dark:focus-visible:outline-brand-300"
                }
              >
                <Icon size={20} className="shrink-0" />
                {section.label}
              </NavLink>
            </li>
          );
        })}
        {upcomingSections.map((section) => {
          const Icon = section.icon;
          return (
            <li key={section.label}>
              <button
                type="button"
                disabled
                aria-describedby={upcomingId}
                className="flex min-h-11 cursor-not-allowed items-center gap-3 rounded-lg px-3 text-left font-medium text-gray-600 md:w-full dark:text-gray-400"
              >
                <Icon size={20} className="shrink-0" />
                {section.label}
              </button>
            </li>
          );
        })}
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
