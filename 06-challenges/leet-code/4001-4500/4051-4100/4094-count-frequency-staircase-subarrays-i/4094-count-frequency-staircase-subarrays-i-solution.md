# 4094. Count Frequency Staircase Subarrays I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-frequency-staircase-subarrays-i/

---

## Solution: Extend Every Start and Check Staircase Lengths — O(n²) time, O(n + max(nums)) space

**Idea:** A staircase with `k` distinct values has exactly `1 + 2 + ... + k = k(k+1)/2` elements, so only subarray lengths `1, 3, 6, 10, ...` can qualify. Fix the start `i` and extend the end `j` one element at a time, maintaining the count of every value and the list of values in order of first appearance. Whenever the current length equals the triangular number `k(k+1)/2`, check that there are exactly `k` distinct values and that the `t`-th value (by first appearance) occurs exactly `t` times.

With `n <= 1500` the lengths up to `n` allow at most about `54` checks per start, each costing `O(k)`, so the total stays near `O(n²)`.

**Algorithm:**
1. For every start `i`, reset the counts and set `k = 1`, `target = 1`.
2. For `j = i..n-1`: increment the count of `nums[j]`, and if it is new append it to the first-appearance list.
3. If `j - i + 1 == target`: count the subarray if the list has `k` values and the `t`-th one (1-indexed) has count `t`; then do `k++` and `target += k`.
4. After finishing the start, undo the counts of the values in the list and continue with the next start.

**Complexity:**

| | |
|---|---|
| Time | O(n²) — every start extends over up to `n` elements; the `O(k)` checks (`k <= sqrt(2n)`) happen only at triangular lengths and add a lower-order term |
| Space | O(n + max(nums)) — the count array and the first-appearance list |
