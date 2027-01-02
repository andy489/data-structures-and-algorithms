# 4017. Peaks in Array II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/peaks-in-array-ii/

---

## Solution: Segment Tree over Peak Positions — O((n + q) log n) time, O(n) space

**Idea:** Call index `k` a *peak* if `nums[k] > nums[k-1]` and `nums[k] > nums[k+1]`. A subarray `nums[i..j]` is a peak subarray iff it contains a peak `k` with `i < k < j`. For a query `[l, r]` only the peaks at positions `l+1 .. r-1` matter; let them be `k_1 < k_2 < ... < k_t`. Count the valid subarrays by their right end `j`: the nearest peak usable is the largest `k_s <= j - 1`, and then any left end `i` in `[l, k_s - 1]` works, giving `k_s - l` choices. Every `j` in `(k_s, k_{s+1}]` gets the same count `k_s - l`, and every `j` in `(k_t, r]` gets `k_t - l`, so

`answer = sum_{s<t} (k_{s+1} - k_s) * (k_s - l) + (r - k_t) * (k_t - l) = A - l * (k_t - k_1) + (r - k_t) * (k_t - l)`, where `A = sum_{s<t} (k_{s+1} - k_s) * k_s`.

`A` is mergeable: a segment tree node stores its first peak, its last peak and its own `A`; combining a left and a right node gives `A = A_left + A_right + (first_right - last_left) * last_left`. An update of `nums[i]` can only change whether `i-1`, `i`, `i+1` are peaks, so three leaves are refreshed.

**Algorithm:**
1. Build a bottom-up segment tree (size a power of two) whose leaf `k` holds `(first = last = k, A = 0)` if `k` is a peak, otherwise "empty" (`first = last = -1`); internal nodes merge children as above.
2. For an update `[2, index, val]`: set `nums[index] = val`, recompute the leaves `index-1 .. index+1` and pull their ancestors up.
3. For a query `[1, l, r]`: decompose the position range `[l+1, r-1]` into tree nodes, absorb them strictly left to right into a running `(first, last, A)` (left-side nodes in visiting order, right-side nodes in reverse order).
4. If no peak was found the answer is `0`; otherwise apply the formula above (in 64-bit, the answer can reach about `n^2 / 2`).

For `nums = [1,3,2,4]`, query `[0,3]`: the only peak in `[1,2]` is `k = 1`, so `answer = (3 - 1) * (1 - 0) = 2`.

**Complexity:**

| | |
|---|---|
| Time | O((n + q) log n) — O(n) build, O(log n) per update and per query |
| Space | O(n) — three arrays of size 2 * (next power of two >= n) |
