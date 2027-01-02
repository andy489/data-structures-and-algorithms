# 3708. Longest Fibonacci Subarray — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-fibonacci-subarray/

---

## Solution: Single Pass with Current Run Length — O(n) time, O(1) space

**Idea:** Whether `nums[i]` extends a Fibonacci subarray ending at `i - 1` depends only on the two previous elements: it does exactly when `nums[i] == nums[i - 1] + nums[i - 2]`. So the longest Fibonacci subarray ending at `i` has length `cur + 1` when that holds, and otherwise restarts at length 2 (any pair `nums[i - 1], nums[i]` is a valid Fibonacci subarray). Track the best length over all positions.

**Algorithm:**
1. Start with `best = 2` and `cur = 2` (the array has at least 3 elements, and any two elements are Fibonacci).
2. For each `i` from `2` to `n - 1`:
   - If `nums[i] == nums[i - 1] + nums[i - 2]`, do `cur++`.
   - Otherwise reset `cur = 2`.
   - Update `best = max(best, cur)`.
3. Return `best`.

The sum of two values up to `10^9` reaches `2 * 10^9`, which overflows a 32-bit `int`, so Java and C# compute it in `long`.

For `nums = [1,1,1,1,2,3,5,1]`: `cur` goes 2, 2, 2, 3 (`1+1=2`), 4 (`1+2=3`), 5 (`2+3=5`), then resets to 2 at the last `1`, so the answer is `5`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the array |
| Space | O(1) — two integer counters |
