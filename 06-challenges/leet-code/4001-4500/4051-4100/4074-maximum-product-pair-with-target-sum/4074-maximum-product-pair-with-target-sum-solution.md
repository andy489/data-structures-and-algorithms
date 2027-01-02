# 4074. Maximum Product Pair With Target Sum — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/maximum-product-pair-with-target-sum/

---

## Solution: Hash Map of Value to Index — O(n) time, O(n) space

**Idea:** For a pair that sums to `target`, the partner of `nums[i]` is forced to be `target - nums[i]`. The condition `nums[i] > nums[j]` means the two values are different, so the two indices are automatically distinct, and it also means we only need to look at `i` whose partner value is strictly smaller than `nums[i]`. Store the index of each value in a hash map (if a value repeats, any of its indices is fine, because the answer may be any pair with the maximum product), then scan the array once and keep the pair with the largest product.

**Algorithm:**
1. Build `indexByValue`, mapping every value of `nums` to an index where it occurs.
2. Keep `best` (the largest product found so far) and `result = [-1, -1]`.
3. For each index `i` with value `x = nums[i]`, let `need = target - x`.
   1. If `need < x` and `need` is in `indexByValue`, the pair `(i, indexByValue[need])` is valid.
   2. If `x * need` is greater than `best` (or no pair has been found yet), update `best` and `result`.
4. Return `result`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass to fill the map and one pass to scan |
| Space | O(n) — the hash map |
