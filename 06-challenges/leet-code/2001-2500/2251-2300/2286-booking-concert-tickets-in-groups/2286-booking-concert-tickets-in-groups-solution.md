# 2286. Booking Concert Tickets in Groups — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/booking-concert-tickets-in-groups/

---

## Solution: Segment Tree (max and sum of free seats) — O(log n) amortized per call, O(n) space

**Idea:** Seats in every row are always taken from the left, so a row is fully described by its number of free seats `free[r]` (the first free seat is `m - free[r]`). Keep a segment tree over the rows where each node stores the **maximum** `free` in its range and the **sum** of `free` in its range.
- `gather(k, maxRow)` needs the leftmost row with `free >= k`: descend the tree by the maximum. If that row is `> maxRow` (or no such row exists) the answer is `[]`.
- `scatter(k, maxRow)` succeeds exactly when the total free seats in rows `0..maxRow` is at least `k`, which is a range-sum query. Seats are then taken from the smallest rows first, so it drains rows from the left. A pointer `firstOpenRow` skips rows that are already full, so every row is skipped at most once.

**Algorithm:**
1. Build the tree (leaves padded to a power of two) with `free[r] = m` for every real row.
2. `gather`: if the root maximum is `< k`, return `[]`. Otherwise walk from the root, going to the left child whenever its maximum is `>= k`, else to the right child. Let `r` be the reached row; if `r > maxRow` return `[]`. Otherwise the seat is `m - free[r]`; set `free[r] -= k` with a point update and return `[r, seat]`.
3. `scatter`: if the sum over rows `0..maxRow` is `< k`, return `false`. Otherwise, starting at `firstOpenRow`, repeatedly take `min(free[row], remaining)` seats from the row (point update); when a row has `0` free seats advance `firstOpenRow`. Return `true`.
4. Sums can reach `n * m = 5 * 10^13`, so they are stored in 64-bit integers (`long` in Java/C#; exact in a JS double since `< 2^53`).

**Complexity:**

| | |
|---|---|
| Time | O(log n) per `gather`; `scatter` is O(log n) plus O(log n) per row touched — each row is fully drained at most once (plus one partially drained row per call), so the total is O((n + calls) log n) |
| Space | O(n) — the segment tree arrays |
