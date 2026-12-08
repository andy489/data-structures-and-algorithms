# 2256. Minimum Average Difference — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-average-difference/

---

## Solution: Prefix Sum — O(n) time, O(1) space

**Idea:** Compute the total sum once, then sweep left to right keeping a running prefix sum. At index `i` the left average is `prefix / (i + 1)` and the right average is `(total - prefix) / (n - i - 1)` (or `0` when no elements remain). Both use integer division. Sums can reach `10^5 * 10^5 = 10^10`, so use 64-bit integers in Java.

**Algorithm:**
1. Compute `total = sum(nums)`.
2. For each `i`, add `nums[i]` to `prefix`.
3. Compute `left = prefix / (i + 1)` and `right = (total - prefix) / (n - i - 1)`, with `right = 0` when `i == n - 1`.
4. Track the smallest `|left - right|`; update only on a strictly smaller value so the smallest index wins ties.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass to sum, one pass to evaluate each index |
| Space | O(1) — only a few running variables |
