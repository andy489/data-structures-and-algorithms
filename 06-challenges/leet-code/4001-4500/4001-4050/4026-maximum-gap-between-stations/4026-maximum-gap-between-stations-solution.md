# 4026. Maximum Gap Between Stations — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-gap-between-stations/

---

## Solution: Leftmost Prefix Match + Rightmost Suffix Match — O(n + m) time, O(n) space

**Idea:** A valid assignment is an occurrence of `skill` as a subsequence of `station`. Let `left[i]` be the index worker `i` gets when `skill[0..i]` is matched greedily from the left (the smallest possible index), and `right[i]` the index worker `i` gets when `skill[i..n-1]` is matched greedily from the right (the largest possible index). In any valid assignment `left[i] <= j_i <= right[i]`. The gap between workers `i - 1` and `i` is `j_i - j_{i-1}`, so it is at most `right[i] - left[i-1]`. This bound is achievable: match the prefix `0..i-1` leftmost, the suffix `i..n-1` rightmost, and since some valid assignment exists, `left[i-1] <= j_{i-1} < j_i <= right[i]`, so the two parts do not overlap. The answer is the best bound over all `i`.

**Algorithm:**
1. Scan `station` from the left with a pointer `p` into `skill`; whenever `station[j] == skill[p]`, set `left[p] = j` and advance `p`.
2. Scan `station` from the right with a pointer `q` starting at `n - 1`; whenever `station[j] == skill[q]`, set `right[q] = j` and decrement `q`.
3. If `n == 1`, return `0`; otherwise return the maximum of `right[i] - left[i-1]` for `1 <= i < n`.

For `skill = "cbc"`, `station = "cbcdbc"`: `left = [0,1,2]`, `right = [2,4,5]`; the candidates are `right[1]-left[0] = 4` and `right[2]-left[1] = 4`, so the answer is `4`.

**Complexity:**

| | |
|---|---|
| Time | O(n + m) — two linear scans of `station` plus one pass over the workers |
| Space | O(n) — the arrays `left` and `right` |
