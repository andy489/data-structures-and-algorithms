# 4140. Count Pairs With Equal Digit Sum and Index Gap — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/

---

## Solution: Delayed Frequency Counting by Digit Sum — O(n log V) time, O(1) space

**Idea:** Process `j` from left to right and keep `countBySum[s]` = number of indices `i` that are already "old enough" (`i <= j - d`) and have digit sum `s`. Then the number of valid pairs ending at `j` is simply `countBySum[digitSum(nums[j])]`. A value is inserted into the counter only once the gap `d` is satisfied, i.e. at step `j` we first insert `nums[j - d]` (if `j >= d`) and then query for `nums[j]`.

A number up to `10^9` has digit sum at most `81` (for `999999999`), so a fixed array of size `82` is enough.

**Algorithm:**
1. Create `countBySum` of size `82`, filled with `0`, and `ans = 0`.
2. For each `j` from `0` to `n - 1`:
   - If `j >= d`, increment `countBySum[digitSum(nums[j - d])]`.
   - Add `countBySum[digitSum(nums[j])]` to `ans`.
3. Return `ans` (use a 64-bit integer: the answer can reach about `n²/2 ≈ 5·10^9`).

For `[13,23,5,31]`, `d = 2`: at `j = 2` we insert `13` (sum 4), query `5` (sum 5) → 0; at `j = 3` we insert `23` (sum 5), query `31` (sum 4) → 1.

**Complexity:**

| | |
|---|---|
| Time | O(n log V) — one pass, each digit sum costs O(log V) ≈ 10 steps |
| Space | O(1) — counter array of fixed size 82 |
