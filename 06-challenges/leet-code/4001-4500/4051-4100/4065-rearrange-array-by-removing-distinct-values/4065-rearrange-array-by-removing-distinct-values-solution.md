# 4065. Rearrange Array by Removing Distinct Values — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/

---

## Solution: Counting Simulation — O(n * V) time, O(V) space

**Idea:** Only the multiset of values matters, so store how many times each value occurs in a count array indexed by value (`V` = the maximum value, at most `100`). One operation is then a single sweep over the values in ascending order: every value whose count is positive is appended to `ans` and its count is decremented. Repeat the sweep until all `n` elements have been appended.

**Algorithm:**
1. Count the occurrences of every value in `countByValue`.
2. While `ans` has fewer than `n` elements, sweep `v = 1..V`:
   1. If `countByValue[v] > 0`, append `v` to `ans` and decrement `countByValue[v]`.
3. Return `ans`.

The number of sweeps equals the largest count of a single value (at most `n`), and each sweep costs `O(V)`.

**Complexity:**

| | |
|---|---|
| Time | O(n * V) — at most `n` sweeps of `V` values each (about `10^4` operations here) |
| Space | O(V) — the count array (plus the output) |
