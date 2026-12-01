// https://leetcode.com/problems/group-employees-of-the-same-salary/

// Solution: Window Function DENSE_RANK — O(n log n) time, O(n) space
/*
SELECT
    employee_id,
    name,
    salary,
    DENSE_RANK() OVER (ORDER BY salary) AS team_id
FROM Employees
WHERE salary IN (
    SELECT salary
    FROM Employees
    GROUP BY salary
    HAVING COUNT(*) >= 2
)
ORDER BY team_id, employee_id;
*/
var groupEmployees = function() {
};
