# 4051. Count Subarrays with Distant Sums — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-subarrays-with-distant-sums/

---

## Solution: Complement Counting with Prefix Sums and a Fenwick Tree — O(n log n) time, O(n) space

**Idea:** With prefix sums `P[0..n]` (`P[0] = 0`), the sum of `nums[i..j-1]` is `P[j] - P[i]` for `i < j`. A subarray is *distant* when `|P[j] - P[i] - goal| >= k`. It is easier to count the opposite — the *close* subarrays, where `|P[j] - P[i] - goal| <= k - 1`, i.e.

`goal - k + 1 <= P[j] - P[i] <= goal + k - 1`, which is equivalent to `P[j] - (goal + k - 1) <= P[i] <= P[j] - (goal - k + 1)`.

For a fixed `j`, this is a range count over the earlier prefix sums `P[0..j-1]`, which a Fenwick tree over the coordinate-compressed prefix sums answers in `O(log n)`. The answer is the total number of subarrays minus the close ones.

When `k = 0` the condition `|...| >= 0` always holds, so every subarray is distant and the answer is `n(n + 1) / 2`.

**Algorithm:**
1. If `k == 0`, return `n(n + 1) / 2`.
2. Build the prefix sums `P` (as 64-bit values) and a sorted copy for coordinate compression.
3. Insert `P[0]` into the Fenwick tree. For `j = 1..n`:
   1. Let `lo = P[j] - (goal + k - 1)` and `hi = P[j] - (goal - k + 1)`.
   2. Add `count(<= hi) - count(<= lo - 1)` to the number of close subarrays.
   3. Insert `P[j]` into the Fenwick tree.
4. Return `n(n + 1) / 2 - close`.

Prefix sums reach about `10^14`, so 64-bit integers are required.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — sorting plus `n` Fenwick updates and queries, each with a binary search |
| Space | O(n) — the prefix sums, the sorted copy and the Fenwick tree |
