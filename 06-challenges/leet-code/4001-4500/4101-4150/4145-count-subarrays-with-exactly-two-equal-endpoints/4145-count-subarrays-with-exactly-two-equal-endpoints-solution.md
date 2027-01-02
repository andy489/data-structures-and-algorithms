# 4145. Count Subarrays With Exactly Two Equal Endpoints — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-subarrays-with-exactly-two-equal-endpoints/

---

## Solution: Count Consecutive Equal-Value Pairs — O(n) time, O(n) space

**Idea:** A valid subarray `nums[i..j]` has `nums[i] == nums[j]` and that value appears exactly twice inside it, so `i < j` (a single element appears only once) and the only two occurrences in `[i, j]` are the endpoints themselves. That means `i` and `j` are *consecutive* occurrences of the same value, and the subarray is then fully determined by the pair. Conversely, every pair of consecutive occurrences of a value gives exactly one valid subarray.

So the answer is the number of consecutive-occurrence pairs: a value occurring `c` times contributes `c - 1`, and the total is `n - (number of distinct values)`.

**Algorithm:**
1. Keep a hash set `seenValues` and `ans = 0`.
2. For each `x` in `nums`: if `x` is already in the set, increment `ans` (it pairs with its previous occurrence); otherwise insert it.
3. Return `ans`.

For `[1,2,1,2,1]`: the repeats are the second `1`, the second `2` and the third `1`, so `ans = 3`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass with expected O(1) hash operations |
| Space | O(n) — the set of distinct values |
