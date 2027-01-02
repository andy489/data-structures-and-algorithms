# 4044. Count Good Cyclic Rotations — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-good-cyclic-rotations/

---

## Solution: Sliding Window over the Circular Array — O(n) time, O(1) space

**Idea:** Every rotation is the circular array read from some start `r` (prefix length `r` moved to the end). Its first half is the circular window `nums[r .. r + n/2 - 1]`, and its second half is everything else, so the second-half sum is `total - firstHalf`. The rotation is good exactly when `firstHalf > total - firstHalf`, i.e. `2 · firstHalf > total`. Moving from start `r` to `r + 1` shifts the window by one: `nums[r]` leaves and `nums[(r + n/2) % n]` enters, so all `n` window sums are obtained in O(n) total. Sums reach about `10^14`, so they need 64-bit integers.

**Algorithm:**
1. Compute `total`, the sum of all elements, and `firstHalf`, the sum of `nums[0 .. n/2 - 1]` (both as 64-bit integers).
2. For each start `r` from `0` to `n - 1`: if `2 * firstHalf > total`, count the rotation as good; then update `firstHalf += nums[(r + n/2) % n] - nums[r]`.
3. Return the count. Each of the `n` prefix lengths is a separate rotation, even if two rotations produce identical arrays.

For `nums = [1,2,3,4,5,6]`: `total = 21`, the window sums for `r = 0..5` are `6, 9, 12, 15, 12, 9`, and `2 · sum > 21` holds for `12, 15, 12`, so the answer is 3.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass for the totals and one pass over the rotations |
| Space | O(1) — a few 64-bit counters |
