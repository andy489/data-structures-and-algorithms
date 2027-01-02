# 3737. Count Subarrays With Majority Element I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-subarrays-with-majority-element-i/

---

## Solution: Running Balance per Start — O(n^2) time, O(1) space

**Idea:** Map every element to `+1` if it equals `target` and to `-1` otherwise. In a subarray with `k` occurrences of `target` and length `len`, `target` is the strict majority exactly when `k > len / 2`, i.e. `k - (len - k) > 0`, i.e. the sum of the mapped values is positive. With `n <= 1000` we can fix every start index, extend the end one element at a time while maintaining the balance, and count the ends where it is positive.

**Algorithm:**
1. For each start `i`, set `balance = 0`.
2. For each end `j >= i`, add `+1` to `balance` if `nums[j] == target`, otherwise `-1`.
3. If `balance > 0`, increment the answer.
4. Return the answer.

**Complexity:**

| | |
|---|---|
| Time | O(n^2) — all `n * (n + 1) / 2` subarrays are visited once |
| Space | O(1) — only a few counters |

---

## Solution 2: Prefix Balances with an Incremental Count — O(n) time, O(n) space

**Idea:** With the same `+1` / `-1` mapping, let `P[k]` be the prefix sum of the first `k` elements. A subarray `(a, b]` is valid when `P[b] > P[a]`, so for each `b` we need the number of earlier prefixes `P[a]` (with `a < b`) that are strictly smaller than `P[b]`. Because consecutive prefix sums differ by exactly `1`, this count can be updated in O(1) instead of queried: keep `cnt[v]` (how many prefixes so far equal `v`) and `less` (how many prefixes so far are `< cur`, where `cur` is the current prefix sum).

- Step `+1` (`cur -> cur + 1`): all prefixes equal to the old `cur` become smaller, so `less += cnt[cur]` (before moving).
- Step `-1` (`cur -> cur - 1`): all prefixes equal to the new `cur` stop being smaller, so `less -= cnt[cur]` (after moving).

This is the same technique used for the `10^5` version (problem 3739).

**Algorithm:**
1. Shift prefix sums by `n` so they index an array `cnt` of size `2n + 1`; start with `cur = n`, `cnt[cur] = 1`, `less = 0`.
2. For each element, apply the `+1` or `-1` update above, add `less` to the answer, then increment `cnt[cur]`.
3. Return the answer (at most `n * (n + 1) / 2 = 500500`, so an `int` is enough here).

**Complexity:**

| | |
|---|---|
| Time | O(n) — O(1) work per element |
| Space | O(n) — the array of prefix-sum frequencies |
