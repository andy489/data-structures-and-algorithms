# 1873. Calculate Special Bonus — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/calculate-special-bonus/

---

## Solution: CASE Expression — O(n) time, O(n) space

**Idea:** Use a `CASE` expression to output `salary` when both conditions hold (odd `employee_id` and name not starting with `'M'`), and `0` otherwise.

**Algorithm:**
1. Select every row from `Employees`.
2. Use `CASE WHEN employee_id % 2 = 1 AND name NOT LIKE 'M%' THEN salary ELSE 0 END` to compute the bonus.
3. Order the result by `employee_id`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single scan of the Employees table |
| Space | O(n) — output stores one row per employee |

**SQL:**
```sql
-- https://leetcode.com/problems/calculate-special-bonus/

-- Solution: CASE Expression — O(n) time, O(n) space
SELECT
    employee_id,
    CASE
        WHEN employee_id % 2 = 1 AND name NOT LIKE 'M%' THEN salary
        ELSE 0
    END AS bonus
FROM Employees
ORDER BY employee_id;
```
