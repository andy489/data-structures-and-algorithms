# 4123. Minimum Cost to Delete Array — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-cost-to-delete-array/

---

## Solution: Even-Size Minimum Subset Sum of the Interior — O(n) time, O(1) space

**Idea:** Each operation "pays" for exactly two original elements (the endpoints of the deleted subarray), and every element is an endpoint of at most one operation; all other elements are removed for free because they lie strictly inside some deleted subarray. The first and last elements of the array have nothing to cover them, so they must be endpoints and are always paid for. Any additional endpoints come in pairs. Conversely, any even-sized set `S` of interior elements is achievable: first delete consecutive pairs of `S` (each deletion also removes everything between its two elements), then delete the remaining array from the first to the last element. So

`answer = nums[0] + nums[n - 1] + (minimum sum of an even-sized subset of nums[1..n-2])`

where the empty subset (sum `0`) is allowed. This formula agrees with an exhaustive search over all deletion orders on thousands of small random arrays.

**Algorithm:**
1. Keep `even = 0` (best sum of an even-sized subset so far) and `odd = +infinity` (best sum of an odd-sized subset so far).
2. For each interior element `x = nums[i]`, `1 <= i <= n - 2`: update both states at once with `even' = min(even, odd + x)` and `odd' = min(odd, even + x)`.
3. Return `nums[0] + nums[n - 1] + even` (use 64-bit integers: the result can reach about `10^5 · 10^9`).

For `[2,-7,3,-5]`: the interior `[-7, 3]` gives `even = min(0, -7 + 3) = -4`, so the answer is `2 - 5 - 4 = -7`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the interior |
| Space | O(1) — two running values |
