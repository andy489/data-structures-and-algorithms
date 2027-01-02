# 3728. Stable Subarrays With Equal Boundary and Interior Sum — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/

---

## Solution: Prefix Sums + Hash Map of (value, prefix) Pairs — O(n) time, O(n) space

**Idea:** Let `P[i]` be the sum of the first `i` elements. The sum strictly between `l` and `r` is `P[r] - P[l + 1]`. The subarray `[l..r]` is stable exactly when `capacity[l] == capacity[r]` and `P[r] - P[l + 1] == capacity[r]`, i.e. `P[l + 1] == P[r] - capacity[r]`. So every left end `l` is described by the pair `(capacity[l], P[l + 1])`, and every right end `r` looks for the pair `(capacity[r], P[r] - capacity[r])`. Counting matches with a hash map gives the answer in one pass.

**Algorithm:**
1. Build the prefix sums `P` (as 64-bit integers, they reach about `10^14`).
2. Keep a hash map `countByKey` from the pair `(capacity[l], P[l + 1])` to the number of left ends seen so far.
3. For each `r` from `2` to `n - 1`: first register `l = r - 2` (the latest left end that leaves at least one element in between), then add `countByKey[(capacity[r], P[r] - capacity[r])]` to the answer.
4. Return the answer (a 64-bit integer, up to about `n^2 / 2`).

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass with expected O(1) hash operations |
| Space | O(n) — prefix sums and the hash map |
