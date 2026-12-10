# 2296. Design a Text Editor — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/design-a-text-editor/

---

## Solution: Two Stacks Around the Cursor — O(k) per operation, O(n) space

**Idea:** Split the text at the cursor into two stacks: `left` holds the characters before the cursor (top = character just left of the cursor) and `right` holds the characters after it (top = character just right of the cursor). Every operation only touches the tops of these stacks, so it costs time proportional to the number of characters moved or inserted, never the full text length.

**Algorithm:**
1. `addText(text)`: push every character of `text` onto `left`.
2. `deleteText(k)`: pop `d = min(k, |left|)` characters from `left` and return `d`.
3. `cursorLeft(k)`: move `min(k, |left|)` characters from the top of `left` to `right`.
4. `cursorRight(k)`: move `min(k, |right|)` characters from the top of `right` to `left`.
5. After either cursor move, return the last `min(10, |left|)` characters of `left`.

**Complexity:**

| | |
|---|---|
| Time | O(k) per call for `deleteText`, `cursorLeft`, `cursorRight` (plus O(1) to read the last 10 characters); O(\|text\|) for `addText` |
| Space | O(n) — total characters currently in the editor |
