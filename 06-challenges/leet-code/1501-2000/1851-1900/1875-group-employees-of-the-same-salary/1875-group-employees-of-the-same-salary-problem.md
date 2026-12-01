# 1875. Group Employees of the Same Salary

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/group-employees-of-the-same-salary/

---

## Problem Statement

Table: `Employees`

```
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| employee_id | int     |
| name        | varchar |
| salary      | int     |
+-------------+---------+
```

`employee_id` is the primary key (column with unique values) for this table.
Each row of this table indicates the employee ID, employee name, and salary.

A company wants to divide the employees into teams such that all the members on each team have the **same salary**. The teams should follow these criteria:

- Each team should consist of **at least two** employees.
- All the employees on a team should have the **same salary**.
- All the employees of the same salary should be assigned to the **same team**.
- If the salary of an employee is unique, we **do not** assign this employee to any team.
- A team's ID is assigned based on the **ascending order of salaries**, and the first team with the lowest salary gets team 1, next gets team 2, and so on.

Write a solution to get the `team_id` of each employee that belongs to a team.

Return the result table ordered by `team_id` in ascending order. In case of a tie, order it by `employee_id` in ascending order.

---

## Examples

**Example 1:**

```
Input:
Employees table:
+-------------+---------+--------+
| employee_id | name    | salary |
+-------------+---------+--------+
| 2           | Meir    | 3000   |
| 3           | Michael | 3000   |
| 7           | Addilyn | 7400   |
| 8           | Juan    | 6100   |
| 9           | Kannon  | 7400   |
+-------------+---------+--------+

Output:
+-------------+---------+--------+---------+
| employee_id | name    | salary | team_id |
+-------------+---------+--------+---------+
| 2           | Meir    | 3000   | 1       |
| 3           | Michael | 3000   | 1       |
| 7           | Addilyn | 7400   | 2       |
| 9           | Kannon  | 7400   | 2       |
+-------------+---------+--------+---------+

Explanation:
Meir (3000) and Michael (3000) are in the same team with team_id = 1 because they share the same salary.
Addilyn (7400) and Kannon (7400) are in the same team with team_id = 2 because they share the same salary.
Juan (6100) is not assigned to any team because his salary is unique.
Team IDs are assigned in ascending order of salaries: 3000 → team 1, 7400 → team 2.
```

---

## Constraints

- `1 <= employee_id <= 100000`
- `1 <= salary <= 100000`
- `1 <= name.length <= 30`
- All `employee_id` values are unique.
