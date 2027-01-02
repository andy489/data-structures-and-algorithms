# 2259. Remove Digit From Number to Maximize Result — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/

---

## Solution: Greedy (First Occurrence Before a Larger Digit, Else Last Occurrence) — O(n) time, O(n) space

**Idea:** All candidate results have the same length, so they compare lexicographically. Removing the digit at position `i` replaces `number[i]` with `number[i + 1]` at that position, so removing an occurrence that is followed by a larger digit increases the number, and the earliest such occurrence gives the biggest gain. If no occurrence is followed by a larger digit, every removal makes the number no larger, and the best choice is to remove the **last** occurrence, because it changes the least significant position.

**Algorithm:**
1. Scan `number` left to right, remembering the index `last` of the latest occurrence of `digit`.
2. At an occurrence `i` of `digit`, if `i + 1 < n` and `number[i + 1] > digit`, remove this occurrence and return immediately.
3. Otherwise continue; after the scan, remove the occurrence at index `last`.

For `number = "1231"`, `digit = "1"`: index `0` is followed by `2 > 1`, so remove it and return `"231"`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one scan plus building the result string |
| Space | O(n) — the resulting string |
