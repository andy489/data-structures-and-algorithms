# 4097. Minimum Value of Merged Integers — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/minimum-value-of-merged-integers/

---

## Solution: Pairwise Concatenation by Arithmetic — O(n) time, O(1) space

**Idea:** Concatenating `a` followed by `b` gives `a * 10^d + b`, where `d` is the number of decimal digits of `b`. The merged values are independent for each pair `(nums[2t], nums[2t + 1])`, so we compute each one and keep the minimum. The largest merged value is `1000 * 10^4 + 1000`, which comfortably fits in a 32-bit integer.

**Algorithm:**
1. Start with `best = infinity`.
2. For every pair `(a, b) = (nums[i], nums[i + 1])` with `i = 0, 2, 4, ...`:
   1. Find `shift = 10^d` as the smallest power of ten strictly greater than `b`.
   2. The merged value is `a * shift + b`; update `best` with it.
3. Return `best`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — each pair is merged in O(1) (at most 4 digit-steps) |
| Space | O(1) — only a few variables |
