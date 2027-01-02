# 4011. Count Subarrays With Even Odd Ratio I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/

---

## Solution: Enumerate Subarrays with Cross-Multiplication — O(n^2) time, O(1) space

**Idea:** With `n <= 1000` every subarray can be checked. Fix the left end `i`, extend the right end `j` one element at a time and maintain the counts `x` (even) and `y` (odd) incrementally. The ratio test `x / y <= a / b` with `y > 0` and `b > 0` is equivalent to the integer test `b * x <= a * y`, so no division or floating point is needed.

**Algorithm:**
1. For each start index `i`, set `x = 0`, `y = 0`.
2. For each end index `j >= i`: if `nums[j]` is even increment `x`, otherwise increment `y`.
3. If `y > 0` and `b * x <= a * y`, increment the answer.
4. Return the answer.

**Complexity:**

| | |
|---|---|
| Time | O(n^2) — every one of the n(n+1)/2 subarrays is examined in O(1) |
| Space | O(1) — only a few counters |

---

## Solution 2: Prefix Sums + Fenwick Tree — O(n log n) time, O(n) space

**Idea:** Rewrite the condition as `b * x - a * y <= 0`. Give every even element the value `+b` and every odd element the value `-a`, and let `P` be the prefix sums (`P[0] = 0`). A subarray `(i, j]` is valid exactly when `P[j] - P[i] <= 0`, i.e. `P[j] <= P[i]`. The requirement `y > 0` is automatic: an all-even subarray has sum `b * x > 0`, so it is never counted. The answer is therefore the number of index pairs `i < j` with `P[i] >= P[j]`, which a Fenwick tree over the compressed prefix values counts in O(log n) per element. This is the same approach that is needed for the hard version (II).

**Algorithm:**
1. Build the prefix sums `P[0..n]`, with step `+b` for even and `-a` for odd elements.
2. Sort and deduplicate `P` to obtain ranks `1..m`.
3. Sweep `j = 0..n`. Let `less` be the number of earlier prefixes with a smaller rank (Fenwick prefix query on `rank - 1`). Then `j - less` earlier prefixes are `>= P[j]`; add that to the answer.
4. Insert the rank of `P[j]` into the Fenwick tree.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — sorting plus n Fenwick updates and queries |
| Space | O(n) — prefix sums, sorted values and the Fenwick tree |
