# 4133. Longest Mirror Subsequence — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/longest-mirror-subsequence/

---

## Solution: Three-Phase DP over (Count, Sum) — O(n³·V) time, O(n²·V) space

**Idea:** A mirror subsequence of length `2m` or `2m + 1` is built in three phases while scanning `nums` left to right: pick `m` elements for the first half, optionally one middle element, then pick `m` elements for the second half. The subsequence is mirror exactly when the first half's sum equals the second half's sum. So track, per phase, how many elements are still needed and the sum that is still unmatched.

Let `half = n / 2` and `V = 20` (the maximum `|nums[i]|`). The states are:
- `A[c][s]` — first half in progress: `c` elements picked, sum `s`. The length so far is `c`.
- `B[c][s]` — the middle element has been taken after a first half of `c` elements and sum `s`. The length so far is `c + 1`.
- `C[c][s]` — second half in progress: `c` elements are still to be picked and `s` is the sum still to be matched. The value stored is the final subsequence length (`-1` if unreachable).

**Algorithm:**
1. Start with `A[0][0] = 0`; everything else is `-1` (unreachable). Sums are stored with an offset, and `|s| <= 2·V·half` always holds.
2. For each `x` in `nums`, compute the new tables from the old ones (skipping `x` keeps every state as is). Transitions that use `x`:
   - `A[c][s] -> A[c+1][s+x]` (extend the first half, needs `c < half`).
   - `A[c][s] -> B[c][s]` with value `c + 1` (`x` is the middle element).
   - `A[c][s] -> C[c-1][s-x]` with value `2c` (`x` is the first element of the second half, needs `c > 0`).
   - `B[c][s] -> C[c-1][s-x]` with value `2c + 1` (needs `c > 0`).
   - `C[c][s] -> C[c-1][s-x]` with the same value (needs `c > 0`).
   - Always keep the maximum value per state.
3. The subsequence is complete and balanced when nothing is left to match: the answer is `max(1, B[0][0], C[0][0])`. `B[0][0] = 1` is the single-element subsequence, and `C[0][0]` covers every longer mirror subsequence.

For `[1,2,3]`: a first half `[1]` would need a later element equal to `1`, and `[2]` would need a later `2`, so no pair exists and the answer is 1.

**Complexity:**

| | |
|---|---|
| Time | O(n · (n/2) · (V·n)) = O(n³·V) — for each of the `n` elements, update `n/2` counts times `O(V·n)` sums (about 40M simple steps at the limits) |
| Space | O(n² · V) — three tables of `(n/2 + 1) × (80·(n/2) + 1)` integers |
