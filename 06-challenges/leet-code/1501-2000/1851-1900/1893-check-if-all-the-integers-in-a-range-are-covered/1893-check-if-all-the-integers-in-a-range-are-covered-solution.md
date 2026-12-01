# 1893. Check if All the Integers in a Range Are Covered — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/

---

## Solution: Difference Array — O(n + R) time, O(R) space

**Idea:** Use a difference array over the integer domain `[1, 50]` to compute the coverage count at each position in one pass. Any position in `[left, right]` with zero coverage means the answer is `false`.

**Algorithm:**
1. Allocate a difference array `diff` of size 52 (indices 1–50).
2. For each interval `[start, end]`, increment `diff[start]` and decrement `diff[end + 1]`.
3. Compute the prefix sum of `diff` from index 1 up to `right`. At each index `i` in `[left, right]`, if the running sum (coverage count) is 0, return `false`.
4. Return `true` if all positions are covered.

**Complexity:**

| | |
|---|---|
| Time | O(n + R) — one pass over ranges to build diff, one pass up to `right` (at most 50) |
| Space | O(R) — difference array of fixed size 52 |
