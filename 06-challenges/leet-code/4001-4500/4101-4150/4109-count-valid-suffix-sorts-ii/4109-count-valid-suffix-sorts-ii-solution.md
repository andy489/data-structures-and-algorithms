# 4109. Count Valid Suffix Sorts II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-valid-suffix-sorts-ii/

---

## Solution: Z-Function + Non-Increasing Runs + Sliding Multiset — O(n + m) time, O(n + m + V) space

**Idea:** Fix a window `w = target[k..k+n-1]`. Sorting the suffix `nums[i..n-1]` keeps `nums[0..i-1]` in place, so index `i` produces `w` exactly when:
1. `nums[0..i-1] == w[0..i-1]`, i.e. `i <= lcp(nums, target[k..])`, the longest common prefix of `nums` and the text starting at `k`. It is also capped by `i <= n - 1`.
2. `w[i..n-1]` is non-increasing. If `runStart[j]` is the start of the maximal non-increasing run of `target` that ends at position `j`, this means `k + i >= runStart[k + n - 1]`, i.e. `i >= max(0, runStart[k + n - 1] - k)`.
3. `nums` and `w` are the same multiset (given equal prefixes this is equivalent to the suffixes being the same multiset, and it does not depend on `i`).

If the multisets differ, `ans[k] = 0`; otherwise `ans[k]` is the number of `i` in `[max(0, runStart[k + n - 1] - k), min(lcp, n - 1)]`.

**Algorithm:**
1. Build `nums + [0] + target` (`0` is a sentinel: all values are `>= 1`) and compute its Z-function; `z[n + 1 + k]` is `lcp(nums, target[k..])` and never exceeds `n`.
2. Compute `runStart[0] = 0` and `runStart[j] = runStart[j-1]` if `target[j-1] >= target[j]`, else `j`.
3. Keep `diff[v] = count of v in nums - count of v in the current window` and the number `nonZero` of values with `diff != 0`. Initialise with `target[0..n-1]`; when the window moves from `k-1` to `k`, remove `target[k-1]` and add `target[k+n-1]`, updating `nonZero` on every 0 <-> non-zero transition.
4. For each `k` with `nonZero == 0`, set `ans[k] = max(0, min(z[n+1+k], n-1) - max(0, runStart[k+n-1] - k) + 1)`; otherwise `0`.

For `nums = [2,2,3]`, `k = 0`: window `[2,2,3]` is the same multiset, `lcp = 3 -> min(3, 2) = 2`, `runStart[2] = 2`, so `i` in `[2, 2]` and `ans[0] = 1`.

**Complexity:**

| | |
|---|---|
| Time | O(n + m) — Z-function, run starts and the sliding window are all linear |
| Space | O(n + m + V) — combined array, Z-array, run starts and the value-count array (V = 10^5) |
