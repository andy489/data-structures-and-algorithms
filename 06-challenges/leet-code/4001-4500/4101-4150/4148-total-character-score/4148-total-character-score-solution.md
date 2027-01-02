# 4148. Total Character Score — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/total-character-score/

---

## Solution: Limit Lookup + Counting — O(n + m) time, O(1) space

**Idea:** Since the characters in `chars` are unique, each letter has at most one limit. Store the limits in a table indexed by letter (letters not in `chars` keep limit `0`), then scan `word` and award a point for a letter only while its running count is still below its limit.

**Algorithm:**
1. Build `limitByChar[26]`, with `limitByChar[chars[i] - 'a'] = limits[i]` (all other entries stay `0`).
2. Keep `seenCount[26]` (all zeros) and `score = 0`.
3. For each character `c` of `word`: if `seenCount[c] < limitByChar[c]`, increment `score`; then increment `seenCount[c]`.
4. Return `score`.

Equivalently, the answer is the sum over `chars[i]` of `min(count of chars[i] in word, limits[i])`.

**Complexity:**

| | |
|---|---|
| Time | O(n + m) — `n = word.length`, `m = chars.length` |
| Space | O(1) — two arrays of size 26 |
