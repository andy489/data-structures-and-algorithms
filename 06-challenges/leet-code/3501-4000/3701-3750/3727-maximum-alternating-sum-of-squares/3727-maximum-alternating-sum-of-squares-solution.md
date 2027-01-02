# 3727. Maximum Alternating Sum of Squares — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-alternating-sum-of-squares/

---

## Solution: Sort and Greedy Sign Assignment — O(n log n) time, O(n) space

**Idea:** Only the squares matter, so the signs of the numbers are irrelevant. An arrangement has `ceil(n/2)` positions with a plus sign (even indices) and `floor(n/2)` with a minus sign (odd indices), and positions can be filled in any order. To maximise the score, give the plus signs to the largest squares and the minus signs to the smallest.

**Algorithm:**
1. Replace every element with its absolute value and sort ascending (equivalent to sorting the squares).
2. The first `n / 2` (integer division) values get a minus sign, the remaining ones a plus sign.
3. Sum the squares with those signs, using 64-bit arithmetic (the result can reach about `1.6 * 10^14`).

For `nums = [1,2,3]`: sorted squares `[1,4,9]`, `n/2 = 1`, score = `-1 + 4 + 9 = 12`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — dominated by the sort |
| Space | O(n) — the array of absolute values (O(log n) extra for the sort in the language runtimes) |
