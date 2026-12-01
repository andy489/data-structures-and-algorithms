# 1859. Sorting the Sentence — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/sorting-the-sentence/

---

## Solution: Sort by Trailing Digit — O(n) time, O(n) space

**Idea:** Each word has a single trailing digit (1–9) indicating its original position. We can place each word directly into the correct slot of a result array by reading that digit, then join the array.

**Algorithm:**
1. Split `s` on spaces to get the shuffled words array.
2. Allocate a result array of the same length.
3. For each word, read the last character as a 1-indexed position, strip the digit, and place the word at `position - 1` in the result array.
4. Join the result array with spaces and return.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single pass over all characters to split, place, and join |
| Space | O(n) — result array and output string proportional to input length |
