# 4013. Count Subarrays With Even Odd Ratio II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-ii/

---

## Solution: Prefix Sums + Fenwick Tree — O(n log n) time, O(n) space

**Idea:** For a subarray with `x` even and `y` odd elements, the condition `x / y <= a / b` (with `y > 0`) is the same as `b * x <= a * y`, i.e. `b * x - a * y <= 0`. Give every even element the value `+b` and every odd element the value `-a`, and let `P` be the prefix sums (`P[0] = 0`). The subarray `(i, j]` is valid exactly when `P[j] - P[i] <= 0`, i.e. `P[j] <= P[i]`. The requirement `y > 0` needs no separate check: an all-even subarray has sum `b * x > 0`, so it can never satisfy the inequality. The answer is therefore the number of index pairs `i < j` with `P[i] >= P[j]`. The prefix values reach about `10^5 * 10^9 = 10^14` in magnitude, so they are compressed to ranks and counted with a Fenwick tree (this is the O(n log n) replacement for the O(n^2) enumeration of the easy version I).

**Algorithm:**
1. Build `P[0..n]` with step `+b` for an even and `-a` for an odd element (use 64-bit integers).
2. Sort and deduplicate `P` to obtain ranks `1..m`.
3. Sweep `j = 0..n`. Let `less` be the number of already inserted prefixes with a smaller rank (Fenwick prefix query on `rank - 1`). Then `j - less` earlier prefixes are `>= P[j]`; add that to the answer.
4. Insert the rank of `P[j]` into the Fenwick tree.
5. Return the answer (a 64-bit integer; it can reach about `5 * 10^9`).

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — sorting plus n Fenwick updates and queries |
| Space | O(n) — prefix sums, sorted values and the Fenwick tree |
