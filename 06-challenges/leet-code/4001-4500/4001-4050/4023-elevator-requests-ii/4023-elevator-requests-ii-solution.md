# 4023. Elevator Requests II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/elevator-requests-ii/

---

## Solution: Interval DP on Sorted Floors (Minimum Latency on a Line) — O(m^2) time, O(m) space

**Idea:** On a line, the set of floors visited so far is always a contiguous interval around `start`, so after sorting the requested floors (plus `start`) the state is the interval `[l, r]` of sorted positions already covered and the end it currently stands at. Instead of adding the completion time of each request, count the penalty per travel segment: while the elevator travels a distance `d` with `k` requests still unfulfilled, it adds `d * k` to the penalty. Since `k` depends only on the interval (`k = m_req - requests inside [l, r]`), the DP is well defined. (`m` is `requests.length`.)

**Algorithm:**
1. Sort the requests and insert `start` into the sorted list if it is not already a request; remember its index `s` and whether it was extra (`extra = 1`) or a real request (`extra = 0`). Let `P` be the number of points.
2. The number of unfulfilled requests while the covered interval is `[l, r]` is `rem = m - ((r - l + 1) - extra)`.
3. Let `atLeft[l]` / `atRight[l]` be the minimum penalty with interval `[l, l + len - 1]` covered and the elevator standing on its left / right end. Start with `len = 1`: `atLeft[s] = atRight[s] = 0`.
4. Grow the interval one point at a time (`len -> len + 1`), moving to the next point on the left (`l - 1`) or on the right (`r + 1`) from either end, paying `distance * rem`:
   - to `l - 1` from the left end: `(pos[l] - pos[l-1]) * rem`; from the right end: `(pos[r] - pos[l-1]) * rem`;
   - to `r + 1` from the right end: `(pos[r+1] - pos[r]) * rem`; from the left end: `(pos[r+1] - pos[l]) * rem`.
5. The answer is the smaller of the two values for the full interval `[0, P - 1]`. Only two layers of the DP are kept, so the memory is linear.

For `n = 6, start = 4, requests = [1,5]`: points `[1,4,5]`, start is index 1 (`extra = 1`). Covering `[1,2]` costs `(5-4) * 2 = 2` (ending at 5), then moving to position 1 costs `(5-1) * 1 = 4`, total `6`.

**Complexity:**

| | |
|---|---|
| Time | O(m^2) — about `m` layers, each with O(m) intervals and O(1) transitions |
| Space | O(m) — two rolling layers (the answer fits in `long`: at most about 2.3 * 10^15) |
