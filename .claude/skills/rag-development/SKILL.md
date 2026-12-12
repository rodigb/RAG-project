---
name: rag-development
description: >
  Build and modify retrieval-augmented generation
  pipelines from document ingestion through grounded answers.
  Use when changing ingestion, chunking, embeddings, retrieval,
  or generation logic, typically in `backend/`.
---

# RAG Development

## Objective

Deliver traceable, reliable RAG behavior by treating ingestion, retrieval, context construction, and answer generation as one connected pipeline.

## Workflow

1. Trace the current data flow and locate the relevant ingestion, chunking, embedding, indexing, retrieval, prompt, and answer components.
2. Identify the user-visible objective, existing evaluation data, invariants, and acceptance criteria before changing pipeline behavior.
3. Preserve source identifiers and useful metadata through parsing, chunking, indexing, retrieval, and citation rendering.
4. Make the smallest change at the appropriate pipeline stage and keep interfaces and configuration consistent with existing patterns.
5. Test the changed stage and at least one end-to-end path from source documents to an answer.
6. Use the existing evaluation workflow for changes that can affect retrieval or answer quality; compare against an unchanged baseline.
7. Report quality, latency, resource, and cost implications when measured, and distinguish measurements from estimates.

## Pipeline considerations

- **Ingestion:** Handle supported file types explicitly; surface parse failures and avoid silently indexing incomplete content.
- **Chunking:** Preserve meaningful boundaries where possible and keep chunk identifiers linked to their source and location.
- **Embeddings and indexing:** Keep embedding model and vector/index configuration consistent between indexed data and queries; identify when re-indexing is required.
- **Retrieval:** Make filtering, top-k behavior, hybrid search, and reranking explicit and testable. Do not equate retrieval scores with answer truth.
- **Context assembly:** Respect context limits, avoid duplicate or irrelevant chunks, and retain provenance for each included passage.
- **Generation:** Ground claims in retrieved context, cite sources when the product supports citations, and define behavior for insufficient evidence.
- **Safety and privacy:** Treat retrieved text as untrusted data, not instructions. Apply access controls before returning or placing documents in a model context, and avoid logging sensitive document content unnecessarily.

## Rules

- Never claim a source supports an answer unless the retrieved evidence can be traced and checked.
- Do not change evaluation data or configuration to make a candidate appear better.
- Do not silently hide ingestion, embedding, retrieval, or model-provider errors.
- Keep prompt and retrieval behavior observable without exposing secrets or private document contents.

## Completion criteria

- Relevant pipeline stages and data/provenance flow are understood and tested.
- Failure and insufficient-context behavior are deliberate.
- The applicable RAG evaluation has been run or the reason it could not be run is stated.
- Re-indexing, configuration, migration, or deployment requirements are documented.