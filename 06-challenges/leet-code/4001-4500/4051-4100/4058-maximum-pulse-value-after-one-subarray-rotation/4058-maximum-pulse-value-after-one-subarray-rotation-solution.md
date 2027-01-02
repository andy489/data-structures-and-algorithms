# 4058. Maximum Pulse Value After One Subarray Rotation — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/

---

## Solution: Minimum Even-Length Subarray Sum of Signed Values — O(n) time, O(1) space

**Idea:** Let `b[i] = (-1)^i * nums[i]`, so the pulse value is `sum(b)`. Left-rotating `nums[l..r]` moves every element of `l+1..r` one position to the left, which flips its sign (`b[i]` becomes `-b[i]`), and moves `nums[l]` to position `r`.

- If `r - l` is even, `l` and `r` have the same parity, so `nums[l]` keeps its sign. The change is `-2 * sum(b[l+1..r])`, where `l+1..r` has an even length.
- If `r - l` is odd, `nums[l]` changes its sign too (`b[l]` becomes `-b[l]`). Together with the flipped elements the change is `-2 * sum(b[l..r])`, where `l..r` has an even length.

In both cases the gain is `-2 * S` for the sum `S` of some subarray of `b` with an **even length >= 2**, and every such subarray is reachable (take `l = start, r = end` in the odd case). So the best result is the original pulse value plus `-2 * min(0, minimum even-length subarray sum of b)`; the `0` stands for "perform no operation".

**Algorithm:**
1. Build the signed prefix sums `P[j] = b[0] + ... + b[j-1]`; `P[n]` is the original pulse value.
2. Scan `j = 2..n`. An even-length subarray ending before `j` starts at some `i <= j - 2` with `i` of the same parity as `j`. Keep `bestPrefix[p]`, the maximum `P[i]` over `i` with parity `p`, and update it with `P[j-2]` before using it.
3. Track `minEven = min(0, P[j] - bestPrefix[j % 2])`.
4. Return `P[n] - 2 * minEven`.

Sums reach about `10^14`, so 64-bit integers are needed in Java (doubles are still exact in JavaScript).

**Complexity:**

| | |
|---|---|
| Time | O(n) — a single pass |
| Space | O(1) in Java (O(n) in Python/JS because the prefix array is stored) |
