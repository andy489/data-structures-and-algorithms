# 4142. Smallest Balanced Split Queries — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/smallest-balanced-split-queries/

---

## Solution: First/Last Occurrence Events — O(n + q · 26 log 26) time, O(26) space

**Idea:** For a query range `[c, d]`, let `m` be the number of letters in the range that occur in `s`, and for each such letter `x` let `first[x]` and `last[x]` be its first and last positions. For a split index `i`:

- left distinct count `L(i)` = number of letters with `first[x] <= i`,
- right distinct count `R(i)` = number of letters with `last[x] > i`, i.e. `m - #(last[x] <= i)`.

Hence `L(i) - R(i) = E(i) - m`, where `E(i)` is the number of the `2m` "events" (all `first[x]` and all `last[x]` values) that are `<= i`. `E(i)` is non-decreasing in `i`, so the balanced split is the smallest `i` with `E(i) = m`:

- Sort the `2m` event positions. The smallest `i` with `E(i) >= m` is `p` = the `m`-th smallest event.
- `E(p) = m` exactly when the `(m+1)`-th smallest event is strictly greater than `p`; otherwise `E` jumps over `m` (e.g. a letter occurring once adds two events at the same index) and no balanced split exists.
- The split must also satisfy `p <= n - 2`.
- If `m = 0` both sides are always empty, so the answer is `0`.

**Algorithm:**
1. Precompute `first[x]` and `last[x]` for the 26 letters in one pass over `s`.
2. For each query `[c, d]`, collect `first[x]` and `last[x]` for every present letter `x` in `[c, d]` (`k = 2m` events) and sort them.
3. If `m = 0` answer `0`. Let `p = events[m-1]`. If `p > n - 2` or `events[m] == p`, answer `-1`; otherwise answer `p`.

For `s = "abcba"`, query `"ac"`: events are `0,4,1,3,2,2` → sorted `0,1,2,2,3,4`, `m = 3`, `p = events[2] = 2`, but `events[3] = 2 = p` → `-1`. For query `"bb"`: events `1,3`, `m = 1`, `p = 1 < events[1] = 3` → `1`.

**Complexity:**

| | |
|---|---|
| Time | O(n + q · 26 log 26) — one pass over `s`, then at most 52 events sorted per query |
| Space | O(26) — first/last arrays and the event buffer (plus O(q) output) |
