# Transaction Search Engine

Explore how five search algorithms find a transaction in a dataset of 100,000 fictional records. Built for the SFWRTECH 4DS3 Data Structures and Algorithms portfolio at McMaster University.

## What you can do

- Browse transactions in their original, shuffled order and select an ID to search.
- Choose a dataset of 100, 1,000, 10,000, or 100,000 records.
- Search with one algorithm or compare all five on the same ID.
- Follow the search path and inspect comparisons, hash probes, and execution times.
- Search for an ID that does not exist to see an unsuccessful search.

## Algorithms

| Algorithm | Approach | Search time: best / average / worst | Extra storage |
| --- | --- | --- | --- |
| Linear search | Check records in order | O(1) / O(n) / O(n) | O(1) |
| Binary search | Merge sort a copy, then narrow the search range | O(1) / O(log n) / O(log n) | O(n) |
| Hash table | Hash IDs into buckets with separate chaining | O(1) / O(1) / O(n) | O(n) |
| Binary search tree | Follow branches in an unbalanced tree | O(1) / O(log n)* / O(n) | O(n) |
| AVL tree | Follow branches in a self-balancing search tree | O(1) / O(log n) / O(log n) | O(n) |

Binary search, the hash table, and both trees build an index before searching. The app reports that construction time separately. The BST average assumes a random insertion order; its shape and performance depend on the order of insertion.

## Getting started

You need Node.js and npm installed. The current Next.js version requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check the code or create a production build:

```bash
npm run lint
npm run build
```

## Dataset

The CSV at `public/transactions.csv` contains fictional transactions, including card payments, e-transfers, bill payments, direct deposits, and bank transfers. Credits represent incoming money; debits represent outgoing money. No real financial data is used.

To regenerate the same shuffled dataset from its seed:

```bash
node scripts/generate.mjs
```

## Understanding the measurements

Each search is warmed up 20 times, then timed over 100 runs using `performance.now()`. The displayed time is the average per search. CSV loading, index construction, rendering, and the separately recorded search path are outside the timed searches. Long paths display their first 50 comparisons.

Timings depend on the browser, hardware, and runtime conditions. Complexity describes how work grows with input size; it is not a prediction of an exact execution time.

## Project structure

```text
app/                     Interface and styles
lib/search.ts            CSV parsing, search structures, and benchmarks
public/transactions.csv  Generated transaction data
scripts/generate.mjs     Seeded dataset generator
```

Built with Next.js, React, TypeScript, and CSS.
