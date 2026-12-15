import { useId } from "react";

import { DocumentsIcon } from "@/assets/icons/DocumentsIcon";
import { UploadIcon } from "@/assets/icons/UploadIcon";

const exampleKnowledgeBases = ["Company handbook", "Product guides"];

export default function KnowledgeBasePage() {
  const uploadHintId = useId();

  return (
    <>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-950 dark:text-white">
            Knowledge Base
          </h1>
          <p className="mt-2 text-gray-700 dark:text-gray-300">
            Organize information for your assistant.
          </p>
        </div>
        <button
          type="button"
          disabled
          aria-describedby={uploadHintId}
          className="flex min-h-11 w-fit cursor-not-allowed items-center gap-2 rounded-lg bg-gray-200 px-4 py-2 font-semibold text-gray-700 dark:bg-gray-800 dark:text-gray-300"
        >
          <UploadIcon size={20} className="shrink-0" />
          Upload knowledge base
        </button>
      </div>

      <p
        id={uploadHintId}
        className="mt-4 text-sm text-gray-700 dark:text-gray-300"
      >
        Uploading is not available yet. The knowledge bases below are examples.
      </p>

      <section aria-labelledby="example-knowledge-bases" className="mt-10">
        <h2
          id="example-knowledge-bases"
          className="text-lg font-semibold text-gray-950 dark:text-white"
        >
          Example knowledge bases
        </h2>
        <ul className="mt-4 space-y-3">
          {exampleKnowledgeBases.map((name) => (
            <li
              key={name}
              className="flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-100">
                <DocumentsIcon size={20} />
              </span>
              <div>
                <h3 className="font-semibold text-gray-950 dark:text-white">
                  {name}
                </h3>
                <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                  Example knowledge base
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
