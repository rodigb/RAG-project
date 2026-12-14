import { useRef } from "react";

const steps = [
  {
    title: "Upload documents",
    description: "Bring the documents you want to explore into one place.",
  },
  {
    title: "Ask a question",
    description: "Ask in your own words about the information you need.",
  },
  {
    title: "Get answers with citations",
    description: "Find an answer alongside references to its sources.",
  },
];

const technologies = [
  "React",
  "TypeScript",
  "Tailwind",
  "FastAPI",
  "Vector search",
];

export default function LandingPage() {
  const howItWorksHeading = useRef<HTMLHeadingElement>(null);

  function showHowItWorks() {
    howItWorksHeading.current?.focus({ preventScroll: true });
    howItWorksHeading.current?.scrollIntoView();
  }

  return (
    <>
      <section className="overflow-hidden bg-brand-50 dark:bg-brand-950">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <p className="mb-5 text-sm font-bold tracking-widest text-brand-700 uppercase dark:text-brand-300">
              Your knowledge, within reach
            </p>
            <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl lg:text-6xl dark:text-white">
              Ask questions about your documents
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-700 dark:text-gray-300">
              A RAG assistant that answers questions from your uploaded
              documents and cites its sources.
            </p>
            <button
              type="button"
              onClick={showHowItWorks}
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-700 px-6 py-3 font-semibold text-white hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700 dark:bg-brand-300 dark:text-brand-950 dark:hover:bg-brand-200 dark:focus-visible:outline-brand-300"
            >
              See how it works{" "}
              <span aria-hidden="true" className="ml-3">
                ↓
              </span>
            </button>
          </div>

          <div
            aria-hidden="true"
            className="rounded-2xl border border-brand-200 bg-white p-6 shadow-xl shadow-brand-900/5 sm:p-8 dark:border-brand-800 dark:bg-gray-900 dark:shadow-black/20"
          >
            <div className="flex items-center gap-2 border-b border-gray-200 pb-5 dark:border-gray-700">
              <span className="size-2 rounded-full bg-brand-500 dark:bg-brand-300" />
              <span className="text-xs font-bold tracking-widest text-gray-600 uppercase dark:text-gray-400">
                From information to insight
              </span>
            </div>
            <div className="mt-7 space-y-4">
              <div className="rounded-xl bg-brand-50 p-5 dark:bg-brand-950">
                <p className="text-sm font-semibold text-brand-700 dark:text-brand-300">
                  01 / Your documents
                </p>
                <div className="mt-4 h-2 w-3/4 rounded-full bg-brand-200 dark:bg-brand-800" />
                <div className="mt-2 h-2 w-1/2 rounded-full bg-brand-200 dark:bg-brand-800" />
              </div>
              <div className="rounded-xl border border-gray-200 p-5 dark:border-gray-700">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  02 / Your questions
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 p-5 dark:border-gray-700">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  03 / Answers with sources
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-sm font-bold tracking-widest text-brand-700 uppercase dark:text-brand-300">
          The process
        </p>
        <h2
          ref={howItWorksHeading}
          tabIndex={-1}
          className="mt-3 scroll-mt-6 rounded-sm text-3xl font-bold tracking-tight text-gray-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700 sm:text-4xl dark:text-white dark:focus-visible:outline-brand-300"
        >
          How it works
        </h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-brand-100 text-sm font-bold text-brand-800 dark:bg-brand-900 dark:text-brand-100">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-lg font-bold text-gray-950 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-3 leading-7 text-gray-700 dark:text-gray-300">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="tech-stack-heading"
        className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <h2
            id="tech-stack-heading"
            className="text-2xl font-bold tracking-tight text-gray-950 dark:text-white"
          >
            Tech stack
          </h2>
          <p className="mt-3 text-gray-700 dark:text-gray-300">
            Built with a modern, open stack.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-800 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-200"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
