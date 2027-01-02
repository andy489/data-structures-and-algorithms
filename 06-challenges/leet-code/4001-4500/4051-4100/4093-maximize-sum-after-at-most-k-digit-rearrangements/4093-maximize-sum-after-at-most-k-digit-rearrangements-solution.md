# 4093. Maximize Sum After At Most K Digit Rearrangements — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/

---

## Solution: Greedy by Rearrangement Gain — O(n log n) time, O(n) space

**Idea:** Each element is rearranged independently, and one operation is enough to turn it into its best form: the digits sorted in non-increasing order give the largest possible number. So the operation on `nums[i]` gains `gain[i] = largest(nums[i]) - nums[i] >= 0`, and the gains do not interact. To maximize the sum with at most `k` operations, apply the operation to the `k` elements with the largest gains.

**Algorithm:**
1. For each `nums[i]`, build the largest number from its digits (sort the digits in descending order) and compute `gain[i] = largest - nums[i]`.
2. Sort the gains in descending order.
3. Return `sum(nums)` plus the sum of the `k` largest gains.

The sum can reach about `10^14`, so 64-bit integers are needed in Java (a double in JavaScript is still exact).

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — computing the gains is O(10n), sorting them is O(n log n) |
| Space | O(n) — the array of gains |
