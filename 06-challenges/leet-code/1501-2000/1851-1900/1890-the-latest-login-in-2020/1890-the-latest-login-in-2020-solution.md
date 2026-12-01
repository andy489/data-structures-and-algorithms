# 1890. The Latest Login in 2020 — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/the-latest-login-in-2020/

---

## Solution: Filter + Group By MAX — O(n) time, O(n) space

**Idea:** Filter the `Logins` table to rows in year 2020, then group by `user_id` and take the maximum `time_stamp` per user.

**Algorithm:**
1. Use `WHERE YEAR(time_stamp) = 2020` to keep only rows from 2020.
2. `GROUP BY user_id` to aggregate per user.
3. Select `MAX(time_stamp) AS last_stamp` to get the latest login within the year.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single scan of the Logins table |
| Space | O(n) — output stores one row per user who logged in during 2020 |
