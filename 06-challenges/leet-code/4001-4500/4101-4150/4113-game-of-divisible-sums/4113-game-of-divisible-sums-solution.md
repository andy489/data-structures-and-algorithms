# 4113. Game of Divisible Sums — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/game-of-divisible-sums/

---

## Solution: Suffix DP on the Score Difference — O(n) time, O(n) space

**Idea:** The elements are always taken from the left, so the only state is the index `i` of the first remaining element. The total of all elements is fixed, so maximizing your own score is the same as maximizing `(your score) - (opponent's score)`. Let `dp[i]` be the best value of `(score of the player to move) - (score of the other player)` over the suffix `nums[i..]`, with `dp[n] = 0`.

From state `i` the mover may take `k = 1` element, or `k = 2` elements if `i + 2 <= n`, collecting `sum` (the sum of those elements):

- If `sum % 3 == 0`, the turn passes, and the opponent then gets `dp[i + k]`, so the option is worth `sum - dp[i + k]`.
- Otherwise the same player moves again, so the option is worth `sum + dp[i + k]`.

`dp[i]` is the maximum over the options, and the answer is `dp[0]`, since Alice moves first.

**Algorithm:**
1. Create `dp` of size `n + 1` with `dp[n] = 0`.
2. For `i` from `n - 1` down to `0`:
   1. Take one element: `s = nums[i]`, value `s - dp[i + 1]` if `s % 3 == 0`, else `s + dp[i + 1]`.
   2. If `i + 2 <= n`, take two: `s = nums[i] + nums[i + 1]`, value `s - dp[i + 2]` if `s % 3 == 0`, else `s + dp[i + 2]`.
   3. Set `dp[i]` to the larger value.
3. Return `dp[0]`.

Values reach about `10^5 * 10^9 = 10^14`, so 64-bit integers are required (JavaScript numbers stay exact, since `10^14 < 2^53`).

**Complexity:**

| | |
|---|---|
| Time | O(n) — two options per state |
| Space | O(n) — the `dp` array |
