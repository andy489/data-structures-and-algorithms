# 1851. Minimum Interval to Include Each Query — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-interval-to-include-each-query/

---

## Solution: Sort + Min-Heap (Offline) — O((n + q) log(n + q)) time, O(n + q) space

**Idea:** Process queries offline in sorted order. Sweep a pointer through the sorted intervals and use a min-heap keyed by interval size. For each query value, push all intervals whose left endpoint is ≤ the query, then pop expired intervals (right endpoint < query). The heap top gives the smallest live interval covering the query.

**Algorithm:**
1. Sort `intervals` by left endpoint. Create an indexed copy of `queries` and sort it by value.
2. Use a min-heap of `(size, right)` pairs.
3. For each `(queryValue, originalIndex)` in sorted order:
   - Push all intervals with `left <= queryValue` onto the heap.
   - Pop intervals from the heap top while `right < queryValue` (they can no longer cover this or any future query).
   - If the heap is non-empty, the top gives the minimum size; otherwise record -1.
4. Write answers back to the result array using `originalIndex`.

**Complexity:**

| | |
|---|---|
| Time | O((n + q) log(n + q)) — sorting intervals and queries plus n pushes and at most n pops |
| Space | O(n + q) — heap holds at most n intervals; result and sorted-query arrays of size q |
