# 3719. Longest Balanced Subarray I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-balanced-subarray-i/

---

## Solution: Fix the Start, Extend the End with a Balance Counter — O(n²) time, O(V) space

**Idea:** With `n <= 1500` an O(n²) scan over all subarrays is enough. For a fixed start `i` we extend the end `j` and keep `balance = (distinct even values) - (distinct odd values)` of `nums[i..j]`. A value changes `balance` only the first time it appears in the current window: `+1` if it is even, `-1` if it is odd. The subarray is balanced exactly when `balance == 0`. To test "first time in this window" in O(1) without clearing a set for every start, store for each value the last start index `i` for which it was seen (`seenForStart[v] == i`).

**Algorithm:**
1. Create `seenForStart` of size `max(nums) + 1`, filled with `-1`.
2. For each start `i`, set `balance = 0`.
3. For each end `j >= i`: let `v = nums[j]`. If `seenForStart[v] != i`, set `seenForStart[v] = i` and add `+1` to `balance` for even `v`, `-1` for odd `v`.
4. If `balance == 0`, update the answer with `j - i + 1`.
5. Return the answer.

For `nums = [1,2,3,2]`: from start `1`, the window `[2]` has balance `+1`, `[2,3]` has `0` (length 2), `[2,3,2]` still `0` because the second `2` is not new (length 3).

**Complexity:**

| | |
|---|---|
| Time | O(n²) — every (start, end) pair is processed in O(1) |
| Space | O(V) — the `seenForStart` array, where `V = 10^5` is the value range |
