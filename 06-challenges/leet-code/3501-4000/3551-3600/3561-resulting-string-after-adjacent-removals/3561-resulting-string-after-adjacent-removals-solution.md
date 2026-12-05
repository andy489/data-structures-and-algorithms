# 3561. Resulting String After Adjacent Removals — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/resulting-string-after-adjacent-removals/

---

## Solution: Stack Simulation — O(n) time, O(n) space

**Idea:** Use a stack to process characters left to right. For each character, check if it and the current stack top are consecutive in the circular alphabet. If so, they form a removable adjacent pair — pop the top. Otherwise, push the character. Because removals expose new adjacencies, the stack naturally handles cascading removals without re-scanning.

Two characters `a` and `b` are consecutive in the circular alphabet when `|a - b| == 1` or `|a - b| == 25` (for the `'z'`/`'a'` wrap-around).

**Algorithm:**
1. Iterate over each character `c` in `s`.
2. If the stack is non-empty and the top character and `c` are consecutive, pop the top (remove the pair).
3. Otherwise push `c`.
4. Build the result string from the remaining stack characters.

**Complexity:**

| | |
|---|---|
| Time | O(n) — each character is pushed and popped at most once |
| Space | O(n) — stack holds at most n characters |
