# 4041. Minimum Operations to Form Subset Sum II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/

---

## Solution: Group Knapsack (divide first, then multiply) — O(n · sum · log²(sum)) time, O(sum) space

**Idea:** This is the follow-up of *Minimum Operations to Form Subset Sum I* and uses the same group knapsack; only the set of values an element can reach changes. Now operations may be interleaved, but a multiplication immediately followed by a division cancels exactly (`floor(2x / 2) = x`), so any optimal sequence can be rewritten, without increasing its length, so that it contains **no multiply-then-divide** pair. Such a sequence is simply `b` divisions followed by `a` multiplications, giving the value `(x >> b) << a` at cost `a + b`. Values above `sum` (or `0`) are useless, so for each element there are only O(log² sum) candidates. Each element may contribute at most one candidate, and we minimize the total cost of reaching `sum` exactly.

**Algorithm:**
1. Let `best[s]` be the minimum number of operations so that the elements processed so far can form a subset with sum `s`. Start with `best[0] = 0` and all other entries `INF`.
2. For each element `x`, for every `b = 0, 1, 2, ...` while `half = x >> b > 0`, enumerate the candidates `(half, b), (2·half, b + 1), (4·half, b + 2), ...` while `value <= sum`.
3. Copy `best` into `nextBest` (the element may be left out). For every candidate `(value, cost)` and every `s >= value`, relax `nextBest[s] = min(nextBest[s], best[s - value] + cost)`, reading from the old `best` so each element is used at most once.
4. Replace `best` by `nextBest` and continue with the next element.
5. The answer is `best[sum]`, or `-1` if it is still `INF`.

For `nums = [6,3]`, `sum = 8`: `3 → 1 → 2` costs 2 (divide, then multiply), and `6 + 2 = 8`, so the answer is 2.

**Complexity:**

| | |
|---|---|
| Time | O(n · sum · log²(sum)) — each element has O(log²(sum)) candidates (divisions × multiplications), each relaxed over `sum` states |
| Space | O(sum) — the two DP arrays |
