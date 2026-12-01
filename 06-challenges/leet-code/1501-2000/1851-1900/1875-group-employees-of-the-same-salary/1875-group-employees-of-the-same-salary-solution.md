# 1875. Group Employees of the Same Salary — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/group-employees-of-the-same-salary/

---

## Solution: Window Function DENSE_RANK — O(n log n) time, O(n) space

**Idea:** Filter out employees whose salary is unique (count = 1 within the salary group), then assign a team ID by ranking the remaining salary groups in ascending order using `DENSE_RANK()`.

**Algorithm:**
1. Use a subquery (or CTE) to count how many employees share each salary value.
2. Filter to keep only employees where `COUNT(*) >= 2` for their salary.
3. Apply `DENSE_RANK() OVER (ORDER BY salary)` to assign consecutive team IDs starting from 1 to each distinct salary group.
4. Return `employee_id`, `name`, `salary`, and `team_id`, ordered by `team_id` then `employee_id`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — sorting for DENSE_RANK window function |
| Space | O(n) — output stores one row per qualifying employee |
