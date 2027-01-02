# 3736. Minimum Moves to Equal Array Elements III — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/

---

## Solution: Raise Everything to the Maximum — O(n) time, O(1) space

**Idea:** Elements can only be increased, so the common final value `v` must be at least `max(nums)`. Each element `nums[i]` needs exactly `v - nums[i]` moves, so the total is `n * v - sum(nums)`, which grows with `v`. The minimum is therefore reached at `v = max(nums)`, giving `n * max(nums) - sum(nums)`, or equivalently the sum of `max(nums) - nums[i]` over all elements.

**Algorithm:**
1. Find `maxValue = max(nums)`.
2. Sum `maxValue - nums[i]` over every element.
3. Return the sum.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass to find the maximum and one to accumulate the differences |
| Space | O(1) — only a few counters |
