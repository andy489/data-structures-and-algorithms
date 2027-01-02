# 2266. Count Number of Texts — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-number-of-texts/

---

## Solution: Linear DP over Runs of Equal Keys — O(n) time, O(n) space

**Idea:** Every letter is typed as a block of identical keys whose length is at most `3` (keys `2`–`6`, `8`) or at most `4` (keys `7` and `9`). So `pressedKeys` splits uniquely into maximal runs of equal digits, and a letter can never span two different digits. Let `dp[i]` be the number of messages that can be produced from the first `i` presses. The last letter uses `1`, `2`, `3` (or `4` for `7`/`9`) presses, all of which must be the same digit as the current press, so `dp[i]` sums `dp[i-k]` for every valid `k` that stays inside the current run.

**Algorithm:**
1. Set `dp[0] = 1` (the empty prefix has one message).
2. For `i` from `1` to `n`, let `c = pressedKeys[i-1]` and `limit = 4` if `c` is `'7'` or `'9'`, else `3`.
3. For `k` from `1` to `limit`: if `i - k >= 0` and the last `k` characters ending at `i` are all equal to `c`, add `dp[i-k]` to `dp[i]` (modulo `10^9 + 7`). Stop at the first `k` where the characters differ.
4. Return `dp[n]`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — at most 4 transitions per position |
| Space | O(n) — the `dp` array |
