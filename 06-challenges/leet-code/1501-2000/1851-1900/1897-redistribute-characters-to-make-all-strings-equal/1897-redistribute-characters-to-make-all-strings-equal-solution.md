# 1897. Redistribute Characters to Make All Strings Equal — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/

---

## Solution: Frequency Count — O(n·k) time, O(1) space

**Idea:** Since we can freely move any character between any two strings, the pool of all characters is shared. We can redistribute them into equal strings if and only if each distinct character's total count across all strings is divisible by the number of strings. If every character divides evenly, each string ends up with the same multiset of characters.

**Algorithm:**
1. Count the frequency of every character across all strings combined.
2. For each character, check whether its total count is divisible by `n = words.length`.
3. If any character's count is not divisible by `n`, return `false`; otherwise return `true`.

**Complexity:**

| | |
|---|---|
| Time | O(n·k) — iterate over every character in every word (k = average word length) |
| Space | O(1) — fixed-size frequency array of 26 entries |
