# 2285. Maximum Total Importance of Roads — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-total-importance-of-roads/

---

## Solution: Greedy by Degree — O(n log n + m) time, O(n) space

**Idea:** The city with value `v` contributes `v` to every road touching it, so it contributes `v * degree` to the total. The total importance is therefore `sum(value[c] * degree[c])` over all cities. By the rearrangement inequality this sum is maximised by pairing the largest values with the largest degrees: the city with the highest degree gets `n`, the next one `n - 1`, and so on.

**Algorithm:**
1. Compute `degree[c]` for every city by adding 1 to both endpoints of each road.
2. Sort the degrees in ascending order.
3. Assign value `i + 1` to the `i`-th smallest degree and sum `degree[i] * (i + 1)` using 64-bit arithmetic.

**Complexity:**

| | |
|---|---|
| Time | O(m + n log n) — counting degrees over `m` roads, then sorting `n` degrees |
| Space | O(n) — the degree array |
