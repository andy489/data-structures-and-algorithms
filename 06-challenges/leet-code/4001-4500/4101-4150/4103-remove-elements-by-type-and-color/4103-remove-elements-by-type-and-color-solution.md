# 4103. Remove Elements by Type and Color — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/remove-elements-by-type-and-color/

---

## Solution: Stack of Runs (Greedy Cancellation) — O(n) time, O(n) space

**Idea:** This is the same idea as removing adjacent duplicates / matching brackets. Scan left to right and keep a stack of runs `(type, color, count)` of the elements that are still present. A run whose `count` reaches `groupSize[type]` can be removed immediately; removing it makes its two neighbours adjacent, and if they share type and color the next element simply extends the run now on top of the stack. Removing a group as soon as it becomes available never hurts, because the elements that form it can only ever be removed as part of such a group.

**Algorithm:**
1. Keep a stack of runs (three parallel arrays `runType`, `runColor`, `runCount`, plus a `top` pointer).
2. For each element `(t, c)`:
   - If the top run has the same type `t` and color `c`, increase its `count`.
   - Otherwise push a new run `(t, c, 1)`.
   - If the top run's `count == groupSize[t]`, pop it.
3. All elements can be removed exactly when the stack is empty at the end.

For `types = [0,1,1,0]`, `colors = [5,3,3,5]`, `groupSize = [2,2]`: push `(0,5,1)`, push `(1,3,1)`, extend it to `(1,3,2)` and pop it, then extend `(0,5,1)` to `(0,5,2)` and pop it, leaving an empty stack, so the answer is `true`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — each element is pushed or counted once, each run is popped at most once |
| Space | O(n) — the stack of runs in the worst case |
