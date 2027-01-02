# 4128. Weighted Range Sum Queries — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/weighted-range-sum-queries/

---

## Solution: Two Fenwick Trees (sum of values, sum of index-weighted values) — O((n + q) log n) time, O(n) space

**Idea:** The weight of `nums[i]` in query `[l, r]` is `i - l + 1`, so

`weighted = Σ (i - l + 1) · nums[i] = Σ i · nums[i] - (l - 1) · Σ nums[i]`  (sums over `i` in `[l, r]`).

Both `Σ nums[i]` and `Σ i · nums[i]` are plain range sums that support point updates, so two Fenwick (binary indexed) trees are enough: `A` over `nums[i]` and `B` over `i · nums[i]`.

**Algorithm:**
1. Build `A` and `B` from `nums` (0-indexed positions, Fenwick stored 1-indexed).
2. Update `[1, idx, val]`: let `d = val - nums[idx]`; add `d` to `A` at `idx` and `d · idx` to `B` at `idx`; set `nums[idx] = val`.
3. Query `[2, l, r]`: `S = A(l..r)`, `T = B(l..r)`; append `T - (l - 1) · S` to the answer.
4. Use 64-bit integers: values reach about `(l - 1) · S ≈ 10^15`, which still fits in a `long` (and in a JS double, below `2^53`).

**Complexity:**

| | |
|---|---|
| Time | O((n + q) log n) — building in O(n log n), each update/query does O(log n) Fenwick steps |
| Space | O(n) — two Fenwick trees and a copy of `nums` |
