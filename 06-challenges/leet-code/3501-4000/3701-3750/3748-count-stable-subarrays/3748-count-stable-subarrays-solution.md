# 3748. Count Stable Subarrays — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-stable-subarrays/

---

## Solution: Non-Decreasing Runs + Prefix Sums — O(n + q) time, O(n) space

**Idea:** A subarray has no inversions exactly when it is non-decreasing, i.e. it lies inside one maximal non-decreasing run of `nums`. Let `cnt[i]` be the number of stable subarrays ending at `i`; this is the length of the run prefix ending at `i` (`cnt[i] = cnt[i-1] + 1` if `nums[i-1] <= nums[i]`, otherwise `1`). Let `pre` be the prefix sums of `cnt`, and `runEnd[i]` the last index of the run containing `i`.

For a query `[l, r]`, let `e = runEnd[l]`:
- If `e >= r`, the whole segment is one non-decreasing run of length `m = r - l + 1`, so the answer is `m * (m + 1) / 2`.
- Otherwise the segment spans several runs. The stable subarrays that start in `[l, e]` (inside the first run, cut off at `l`) number `t * (t + 1) / 2` with `t = e - l + 1`. Every other stable subarray ends at some index in `e+1 .. r` and lies entirely inside that index's own run, which starts at `e + 1` or later, so it is already counted by `cnt` and lies within `[l, r]`. Their total is `pre[r+1] - pre[e+1]`.

**Algorithm:**
1. Compute `cnt` and `pre` (a long array of size `n + 1`) left to right.
2. Compute `runEnd` right to left: `runEnd[n-1] = n-1`, and `runEnd[i] = runEnd[i+1]` if `nums[i] <= nums[i+1]`, else `i`.
3. Answer each query with the formula above, using 64-bit integers.

For `nums = [3,1,2]`: `cnt = [1,1,2]`, `pre = [0,1,2,4]`, `runEnd = [0,2,2]`. Query `[0,2]`: `e = 0`, `t = 1` gives `1`, plus `pre[3] - pre[1] = 3`, total `4`.

**Complexity:**

| | |
|---|---|
| Time | O(n + q) — linear preprocessing and O(1) per query |
| Space | O(n) — the `cnt`/`pre`/`runEnd` arrays (plus O(q) for the output) |
