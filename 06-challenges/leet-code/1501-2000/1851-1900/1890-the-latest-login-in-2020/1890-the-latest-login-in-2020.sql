-- https://leetcode.com/problems/the-latest-login-in-2020/

-- Solution: Filter + Group By MAX — O(n) time, O(n) space
SELECT
    user_id,
    MAX(time_stamp) AS last_stamp
FROM Logins
WHERE YEAR(time_stamp) = 2020
GROUP BY user_id;
