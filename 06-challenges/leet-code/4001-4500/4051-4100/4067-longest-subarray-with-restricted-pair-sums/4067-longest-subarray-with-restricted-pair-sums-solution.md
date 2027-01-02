# 4067. Longest Subarray With Restricted Pair Sums — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/

---

## Solution: Sliding Window with Value Counts — O(n * V) time, O(V) space

**Idea:** Validity is monotone: every subarray of a valid subarray is valid (a bad triple inside it would also be a bad triple in the larger one). So a two-pointer window works: extend `right`, and while the window is invalid move `left` forward. Since the window was valid before `nums[right]` was added, any bad triple must use the new element, so only triples involving `v = nums[right]` have to be checked. Because all values are positive and at most `V = 500`, this is done with a count array `countByValue` over the window instead of scanning indices.

A bad triple that uses the new element is one of:
- `v` is the sum: `a + b = v` with `a, b` at two other indices. Try every `a` in `1..v/2` with `b = v - a`. If `a == b` we need `countByValue[a] >= 2`, otherwise both `countByValue[a] > 0` and `countByValue[b] > 0`. (Both `a, b < v`, so they never coincide with the new element.)
- `v` is a summand: `v + b = c` with `b` and `c` at two other indices. Try every `b` in `1..V - v` with `c = v + b`. Here `c > v` and `c > b`, so `c` is always a different index; for `b` we must not count the new element itself, i.e. we need `countByValue[b] - (b == v ? 1 : 0) > 0` and `countByValue[c] > 0`.

**Algorithm:**
1. Keep `left = 0` and the count array of the window.
2. For each `right`, add `nums[right]` to `countByValue`.
3. While the check above reports a bad triple for `v = nums[right]`, remove `nums[left]` from the counts and increment `left`.
4. Update the answer with `right - left + 1`.

**Complexity:**

| | |
|---|---|
| Time | O(n * V) — each element is added and removed once, and each check costs `O(V)` (about `10^6` operations per pass here) |
| Space | O(V) — the count array |
