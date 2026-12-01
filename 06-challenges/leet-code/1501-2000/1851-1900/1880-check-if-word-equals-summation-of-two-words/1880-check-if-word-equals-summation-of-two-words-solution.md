# 1880. Check if Word Equals Summation of Two Words — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/

---

## Solution: Digit Concatenation — O(n) time, O(1) space

**Idea:** Each letter `'a'`–`'j'` maps to a digit `0`–`9`. The numerical value of a word is formed by treating each letter as a digit and building the number left-to-right (like parsing a decimal integer digit by digit). We compute this value for all three words and check whether `value(firstWord) + value(secondWord) == value(targetWord)`.

**Algorithm:**
1. For each word, initialise `value = 0`.
2. For every character `ch` in the word, update `value = value * 10 + (ch - 'a')`.
3. Return `wordValue(firstWord) + wordValue(secondWord) == wordValue(targetWord)`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single pass over each word of length at most 8 |
| Space | O(1) — only integer accumulators used |
