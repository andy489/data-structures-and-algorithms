# 4132. Valid Prefix Sum Rearrangement — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/valid-prefix-sum-rearrangement/

---

## Solution: Sort and Repair the Single Bad Prefix — O(n log n) time, O(1) extra space

**Idea:** All elements are positive, so the prefix sums of any order are strictly increasing and can hit `k` at most once. Sort ascending; if no prefix equals `k` we are done. Otherwise exactly one prefix `S_i = k` is bad and we repair it by pulling a larger element forward so that the prefix jumps over `k`.

**Algorithm:**
1. Let `total` be the sum of `nums`. If `total == k`, the full array always sums to `k`: return `[]`.
2. Sort `nums` ascending and scan the prefix sums. If none equals `k` (this includes `total < k`), return the sorted array.
3. Let `i` be the index with `S_i = k`. Since `total > k`, `i < n - 1`.
4. If `nums[n-1] != nums[i]`, swap `nums[i]` and `nums[n-1]`. The new prefix at `i` is `S_{i-1} + nums[n-1] > k`, so every prefix from `i` on exceeds `k`, and earlier prefixes are unchanged and below `k`.
5. Otherwise `nums[i..n-1]` are all equal to the maximum `M`. Find the last index `p < i` with `nums[p] < M`. If there is none, all elements equal `M` and `k` is a multiple of `M` smaller than `total`: every arrangement has prefix sum `k`, so return `[]`.
6. Else swap `nums[p]` and `nums[n-1]`. Prefixes before `p` are unchanged and below `k`. For `q` in `[p, i]` the new prefix is `S_{p-1} + (q-p+1)·M`, while `k = S_{p-1} + nums[p] + (i-p)·M`. They are equal only if `nums[p] = (q-i+1)·M`, which is impossible: for `q < i` the right side is at most 0, and for `q = i` it equals `M > nums[p]`. At `q = i` the new prefix exceeds `k` by `M - nums[p] > 0`, so all later prefixes exceed `k` too. Return the array.

For `nums = [1,1,1], k = 2`: sorted `[1,1,1]`, prefix `2` hits at `i = 1`, `nums[2] == nums[1]` and no smaller element exists, so the answer is `[]`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — dominated by sorting; the remaining passes are linear |
| Space | O(1) extra — the array is rearranged in place (plus the sort's own space) |
