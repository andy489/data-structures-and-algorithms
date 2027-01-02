# 4010. Maximize Pair Strength Using GCD — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/maximize-pair-strength-using-gcd/

---

## Solution: Brute Force over All Pairs — O(n² log A) time, O(1) space

**Idea:** With `n <= 2000` there are at most about 2 million pairs, so we can simply evaluate every pair. For a pair `(a, b)` with `g = gcd(a, b)` the strength `a * b / g²` equals `(a / g) * (b / g)`, which is always an integer and avoids the larger intermediate product. Values reach `10^5 * 10^5 = 10^10`, so the result must be kept in a 64-bit integer.

**Algorithm:**
1. Set `best = 0`.
2. For every pair `i < j`, compute `g = gcd(nums[i], nums[j])` with the Euclidean algorithm.
3. Compute `(nums[i] / g) * (nums[j] / g)` as a 64-bit value and update `best`.
4. Return `best`.

**Complexity:**

| | |
|---|---|
| Time | O(n² log A) — n²/2 pairs, each gcd takes O(log A) steps, where A is the maximum value |
| Space | O(1) — only a few variables |
