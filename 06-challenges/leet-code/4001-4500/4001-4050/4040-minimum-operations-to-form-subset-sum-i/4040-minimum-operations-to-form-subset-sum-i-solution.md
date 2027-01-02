# 4040. Minimum Operations to Form Subset Sum I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/

---

## Solution: Group Knapsack (one shift per element) — O(n · sum · log(sum)) time, O(sum) space

**Idea:** Because all multiplications must come before all divisions, an element `x` that is multiplied `a` times and divided `b` times ends at `floor(x · 2^a / 2^b)`, which equals `x · 2^(a-b)` when `a >= b` and `floor(x / 2^(b-a))` otherwise. Doing both `a > 0` and `b > 0` is therefore never better than the single net shift, so each element has only two kinds of useful moves: multiply `a` times (value `x · 2^a`, cost `a`) or divide `b` times (value `floor(x / 2^b)`, cost `b`). Values larger than `sum` or equal to `0` can never help. What remains is a 0/1 group knapsack: every element contributes at most one of its candidate values (or nothing), and we minimize the total cost of reaching the exact sum.

**Algorithm:**
1. Let `best[s]` be the minimum number of operations so that the elements processed so far can form a subset with sum `s`. Start with `best[0] = 0` and all other entries `INF`.
2. For each element `x`, build its candidate list `(value, cost)`: `(x, 0), (2x, 1), (4x, 2), ...` while `value <= sum`, and `(x/2, 1), (x/4, 2), ...` while `value > 0` (keeping only `value <= sum`).
3. Copy `best` into `nextBest` (the element may be left out of the subset). For every candidate `(value, cost)` and every `s >= value`, relax `nextBest[s] = min(nextBest[s], best[s - value] + cost)`. Reading from the old `best` guarantees that each element is used at most once and with a single candidate.
4. Replace `best` by `nextBest` and continue with the next element.
5. The answer is `best[sum]`, or `-1` if it is still `INF`.

**Complexity:**

| | |
|---|---|
| Time | O(n · sum · log(sum)) — each element has O(log(sum)) candidates and each is relaxed over `sum` states |
| Space | O(sum) — the two DP arrays |
