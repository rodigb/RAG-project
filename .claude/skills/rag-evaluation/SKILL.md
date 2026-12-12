---
name: rag-evaluation
description: >
  Evaluate RAG pipeline changes affecting document
  chunking, embeddings, retrieval, reranking or
  answer generation.
  Use when running or reporting evaluations with the
  datasets and scripts in `evaluations/`.
---

# RAG Evaluation

## Objective

Ensure changes to the RAG pipeline improve or
preserve retrieval and answer quality.

## Workflow

1. Identify the affected pipeline components.
2. Load the existing evaluation dataset.
3. Run the baseline evaluation.
4. Run the evaluation against the proposed changes.
5. Compare results and identify regressions.
6. Produce a structured evaluation report.

## Metrics

- Recall@K
- Precision@K
- Mean Reciprocal Rank (MRR)
- Answer faithfulness
- Answer relevance
- Citation accuracy
- Retrieval latency
- Token consumption
- Estimated cost per query

## Rules

- Never fabricate evaluation results.
- Never modify test data to hide regressions.
- Use the same dataset and configuration when
  comparing pipeline versions.
- Report accuracy, latency and cost trade-offs.
- Flag regressions before recommending a merge.

## Completion criteria

- Evaluation results are reproducible.
- Baseline and candidate results are compared.
- Regressions are explicitly documented.
- Relevant automated tests pass.

## Report format

Include the evaluation date, code or configuration versions, dataset identity, and the exact commands or procedure used. Report baseline and candidate values side by side for each metric, along with sample counts and any aggregation method.

Separate measured results from estimates. Describe material regressions, improvements, uncertainty, and trade-offs; do not imply that a change caused an improvement if the comparison was not controlled. If an evaluation cannot be run, state the blocker and do not present unmeasured outcomes as results.