# 3704. Count No-Zero Pairs That Sum to N — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-no-zero-pairs-that-sum-to-n/

---

## Solution: Digit DP over Column Addition — O(log n) time, O(1) space

**Idea:** Add `a` and `b` column by column from the least significant digit, exactly like schoolbook addition, and count the digit choices that reproduce the digits of `n`. Every digit of `a` and `b` that exists must be in `1..9` (no zeros). A number may be shorter than `n`; once it has ended, all its higher digits are absent (contribute `0`). So the DP state after each column is `(carry, aEnded, bEnded)`, where `aEnded` / `bEnded` say that the number has no digit at the current and all higher columns.

**Algorithm:**
1. Extract the digits of `n` from least significant to most significant.
2. Start with one way in the state `carry = 0`, `aEnded = false`, `bEnded = false`.
3. For each column with target digit `d`, for each state and each choice of "`a` ends here" (only if `a` has not ended already, and never in the first column, because `a >= 1`) and likewise for `b`:
   - the digit of `a` is `0` if it has ended, otherwise any of `1..9`; same for `b`;
   - if `(da + db + carry) % 10 == d`, add the count to the state `((da + db + carry) / 10, aEnded', bEnded')`.
4. The answer is the total count over the states with `carry = 0` after the last column (a leftover carry would make the sum exceed `n`).

Each number has a unique length, so every pair `(a, b)` is counted exactly once. For `n = 11` the only valid first-column choices are digit pairs summing to `11` (8 of them), leaving carry `1` that is absorbed by the top digit `1` with both numbers ended, giving `8`.

**Complexity:**

| | |
|---|---|
| Time | O(log n) — about 16 columns, each with 8 states and at most 81 digit pairs |
| Space | O(1) — 8 DP states per column |
