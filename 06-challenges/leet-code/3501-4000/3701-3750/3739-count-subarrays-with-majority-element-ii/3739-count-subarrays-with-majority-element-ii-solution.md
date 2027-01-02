# 3739. Count Subarrays With Majority Element II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-subarrays-with-majority-element-ii/

---

## Solution: Prefix Balances with an Incremental Count — O(n) time, O(n) space

**Idea:** Map every element to `+1` if it equals `target` and to `-1` otherwise. `target` is the strict majority of a subarray exactly when the sum of the mapped values is positive. With prefix sums `P[0..n]` (`P[0] = 0`), the subarray `(a, b]` is valid when `P[b] > P[a]`. So for each `b` we need the number of earlier prefixes `P[a]` (`a < b`) strictly smaller than `P[b]`. The quadratic scan of problem 3737 is too slow for `n = 10^5`, but consecutive prefix sums differ by exactly `1`, so this count can be maintained in O(1) per step instead of being queried: keep `cnt[v]` (how many prefixes so far equal `v`) and `less` (how many prefixes so far are `< cur`, where `cur` is the current prefix sum).

- Step `+1` (`cur -> cur + 1`): all prefixes equal to the old `cur` become smaller, so `less += cnt[cur]` (before moving).
- Step `-1` (`cur -> cur - 1`): all prefixes equal to the new `cur` stop being smaller, so `less -= cnt[cur]` (after moving).

(A Fenwick tree or merge sort over the prefix sums also works in O(n log n), but this walk avoids it.)

**Algorithm:**
1. Shift prefix sums by `n` so they index an array `cnt` of size `2n + 1`; start with `cur = n`, `cnt[cur] = 1`, `less = 0`.
2. For each element, apply the `+1` or `-1` update above, add `less` to the answer (a `long`, up to about `n^2 / 2`), then increment `cnt[cur]`.
3. Return the answer.

**Complexity:**

| | |
|---|---|
| Time | O(n) — O(1) work per element |
| Space | O(n) — the array of prefix-sum frequencies |
