# 1856. Maximum Subarray Min-Product — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-subarray-min-product/

---

## Solution: Monotonic Stack + Prefix Sums — O(n) time, O(n) space

**Idea:** For each element `nums[i]`, find the widest subarray where `nums[i]` is the minimum. This is the classic "previous smaller element" / "next smaller element" problem solved with a monotonic stack. Once we know the left and right boundaries for each element as minimum, we can use a prefix sum array to compute the subarray sum in O(1) and calculate the min-product.

**Algorithm:**
1. Build a prefix sum array `prefix` where `prefix[i] = nums[0] + ... + nums[i-1]`.
2. Use a monotonic (ascending) stack to compute for each index `i`:
   - `left[i]` — index of the nearest element to the left strictly smaller than `nums[i]` (or `-1`).
   - `right[i]` — index of the nearest element to the right smaller than or equal to `nums[i]` (or `n`).
3. For each `i`, the subarray where `nums[i]` is the minimum spans `(left[i], right[i])` exclusive, i.e. indices `left[i]+1 .. right[i]-1`.
4. The sum of that subarray is `prefix[right[i]] - prefix[left[i]+1]`.
5. The min-product is `nums[i] * (prefix[right[i]] - prefix[left[i]+1])`.
6. Take the maximum over all `i`, then return the result modulo `10^9 + 7`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single pass for prefix sums, two passes for left/right boundaries via stack |
| Space | O(n) — prefix sum array, left/right arrays, stack |
