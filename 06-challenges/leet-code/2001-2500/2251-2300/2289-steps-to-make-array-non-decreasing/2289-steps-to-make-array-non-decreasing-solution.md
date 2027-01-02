# 2289. Steps to Make Array Non-decreasing — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/steps-to-make-array-non-decreasing/

---

## Solution: Monotonic Stack with Removal Time — O(n) time, O(n) space

**Idea:** Simulating the steps is O(n^2) in the worst case, so instead compute for every element the step at which it gets removed (`0` if it is never removed). An element `nums[i]` can only be removed after everything between it and its **previous strictly greater** element has been removed, because until then its left neighbour is not greater than it. Once that happens (one step after the last of those elements disappears), the previous greater element becomes its left neighbour and it is removed in the next step. So, with `steps[i]` the removal step of `nums[i]`:

- if there is no element to the left greater than `nums[i]`, then `steps[i] = 0` (it is never removed);
- otherwise `steps[i] = 1 + max(steps[j])` over the elements `j` between the previous greater element and `i` (and `0` for the maximum of an empty set).

The elements between the previous greater element and `i` are exactly the ones we pop from a monotonic stack (non-increasing values from bottom to top). The answer is the maximum `steps[i]`.

**Algorithm:**
1. Keep a stack of pairs `(value, steps)` with strictly decreasing values from bottom to top.
2. For each `x = nums[i]` set `cur = 0` and, while the stack top has `value <= x`, pop it and set `cur = max(cur, steps of popped)`.
3. If the stack is now empty, `steps = 0`; otherwise `steps = cur + 1`.
4. Push `(x, steps)` and update `answer = max(answer, steps)`.
5. Return `answer`.

For `nums = [5,3,4,...]`: `5` gets `0`; `3` sits above `5` and gets `1`; `4` pops `3` (`cur = 1`), stays above `5`, and gets `2`, which matches the removal in step 2 of the example.

**Complexity:**

| | |
|---|---|
| Time | O(n) — every element is pushed and popped at most once |
| Space | O(n) — the stack in the worst case (strictly decreasing array) |
