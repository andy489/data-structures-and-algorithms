# 2281. Sum of Total Strength of Wizards — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/sum-of-total-strength-of-wizards/

---

## Solution: Monotonic Stack + Prefix Sums of Prefix Sums — O(n) time, O(n) space

**Idea:** Use the "contribution of each minimum" technique. For every index `i`, find the subarrays in which `strength[i]` is the minimum, and add `strength[i] * (sum of those subarrays)`. Let `left` be the index of the previous element **strictly smaller** than `strength[i]` (or `-1`) and `right` the index of the next element **smaller or equal** (or `n`); using strict on one side and non-strict on the other assigns every subarray to exactly one minimum even with ties. The subarrays are `[a, b]` with `left < a <= i <= b < right`.

With prefix sums `P[k] = strength[0] + ... + strength[k-1]`, the sum of `[a, b]` is `P[b+1] - P[a]`. Summing over all valid `(a, b)`:

`(i - left) * sum_{b=i}^{right-1} P[b+1]  -  (right - i) * sum_{a=left+1}^{i} P[a]`

Both inner sums are range sums of `P`, so precompute prefix sums of the prefix sums: `S[k] = P[0] + ... + P[k-1]`. Then `sum_{b=i}^{right-1} P[b+1] = S[right+1] - S[i+1]` and `sum_{a=left+1}^{i} P[a] = S[i+1] - S[left+1]`. The monotonic stack finds all `left` / `right` bounds in O(n). Everything is taken modulo `10^9 + 7` (keeping differences non-negative); products of two residues need 64-bit arithmetic (`long`, or `BigInt` in JavaScript).

**Algorithm:**
1. Build `P` (length `n + 1`) and `S` (length `n + 2`), both modulo `10^9 + 7`.
2. With a monotonic stack, compute `left[i]` (previous strictly smaller) and `right[i]` (next smaller or equal).
3. For each `i`, compute `total = (i - left) * (S[right+1] - S[i+1]) - (right - i) * (S[i+1] - S[left+1])` modulo `10^9 + 7` and add `strength[i] * total` to the answer.
4. Return the answer modulo `10^9 + 7`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — each element is pushed and popped at most once, the rest is O(1) per index |
| Space | O(n) — the prefix arrays, the bounds and the stack |
