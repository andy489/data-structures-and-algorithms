# 1853. Convert Date Format — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/convert-date-format/

---

## Solution: DATE_FORMAT — O(n) time, O(n) space

**Idea:** Use MySQL's `DATE_FORMAT` function with the appropriate format specifiers to produce the required string representation directly.

**Algorithm:**
1. Select every row from `Days`.
2. Apply `DATE_FORMAT(day, '%W, %M %e, %Y')` where:
   - `%W` — full weekday name (e.g. `Tuesday`)
   - `%M` — full month name (e.g. `April`)
   - `%e` — day of the month without a leading zero (e.g. `9` not `09`)
   - `%Y` — four-digit year (e.g. `2022`)

**Complexity:**

| | |
|---|---|
| Time | O(n) — single scan of the Days table |
| Space | O(n) — output stores one formatted string per row |
