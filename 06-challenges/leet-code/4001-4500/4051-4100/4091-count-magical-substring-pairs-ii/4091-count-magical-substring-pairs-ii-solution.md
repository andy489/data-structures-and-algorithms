# 4091. Count Magical Substring Pairs II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-magical-substring-pairs-ii/

---

## Solution: Move-to-Front Order of Last/First Occurrences — O(26 * n) time, O(26 * n) space

**Idea:** As in the easy version, fix the split `j` and count, for each `d`, the starts `i` with `distinct(s[i..j]) = d` (call it `left[d]`) and the ends `k` with `distinct(s[j+1..k]) = d` (call it `right[d]`). The answer is the sum over `j` and `d` of `left[d] * right[d]`. With `n` up to `10^5` the histograms must be obtained without scanning the string for every `j`.

The number of distinct letters of `s[i..j]` only changes when `i` crosses the last occurrence (up to `j`) of some letter. Let the letters present in `s[0..j]` be sorted by last occurrence descending, with last positions `p_1 > p_2 > ... > p_m`. Then `distinct(s[i..j]) = d` exactly for `p_{d+1} < i <= p_d`, so `left[d] = p_d - p_{d+1}` with `p_{m+1} = -1`.

Symmetrically, for the suffix `s[p..]` let the letters be sorted by first occurrence ascending, with first positions `q_1 < q_2 < ... < q_m`. Then `distinct(s[p..k]) = d` exactly for `q_d <= k < q_{d+1}`, so `right[d] = q_{d+1} - q_d` with `q_{m+1} = n`.

Both orderings are maintained with a move-to-front list of at most `26` letters: when a new character is scanned, it moves to the front and its position is recorded.

**Algorithm:**
1. Scan `p` from `n - 1` down to `1`, maintaining the list ordered by first occurrence (front = smallest position). After processing `p`, store `right[d] = q_{d+1} - q_d` for `d = 1..m` (a flat array of `27` slots per start).
2. Scan `j` from `0` to `n - 2`, maintaining the list ordered by last occurrence (front = largest position). After processing `j`, compute `left[d] = p_d - p_{d+1}` for `d = 1..m`.
3. Add `sum of left[d] * right_{j+1}[d]` to the result; values of `d` above the number of distinct letters in the suffix have `right[d] = 0` and contribute nothing.
4. Return the result.

The answer is at most about `n^3 / 6 ≈ 1.7 * 10^14`, so Java needs `long` (JavaScript doubles and Python integers are exact here).

**Complexity:**

| | |
|---|---|
| Time | O(26 * n) — for each position a move-to-front update and a loop over at most `26` distinct counts |
| Space | O(26 * n) — the stored right-side counts for every suffix start |
