# 1892. Page Recommendations II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/page-recommendations-ii/

---

## Solution: Bidirectional Friendship Union + Left Anti-Join — O(F + L) time, O(F + L) space

**Idea:** The `Friendship` table is undirected but stores only one direction (`user1_id < user2_id`). To find all friends of every user, normalise it into a directed view by unioning the original rows with their mirror. Then join with `Likes` to get candidate pages, and filter out pages the user already likes by using `NOT EXISTS`.

**Algorithm:**
1. Build a `friends` CTE that unions `(user1_id, user2_id)` with `(user2_id, user1_id)` so every friendship appears in both directions.
2. Join `friends` with `Likes` on `friend_id = user_id` to get `(user_id, page_id)` candidate pairs — pages liked by at least one friend.
3. Exclude any `(user_id, page_id)` pair that also exists in `Likes` for the same `user_id` (the page is already liked).
4. `GROUP BY user_id, page_id` and return `COUNT(*) AS friends_likes`.

**Complexity:**

| | |
|---|---|
| Time | O(F + L) — F = rows in Friendship, L = rows in Likes; the union and join scan each table once |
| Space | O(F + L) — the normalised friendship CTE doubles the Friendship table, plus the join result |

```sql
WITH friends AS (
    SELECT user1_id AS user_id, user2_id AS friend_id FROM Friendship
    UNION ALL
    SELECT user2_id AS user_id, user1_id AS friend_id FROM Friendship
)
SELECT
    f.user_id,
    l.page_id,
    COUNT(*) AS friends_likes
FROM friends f
JOIN Likes l ON l.user_id = f.friend_id
WHERE NOT EXISTS (
    SELECT 1 FROM Likes ul
    WHERE ul.user_id = f.user_id
      AND ul.page_id = l.page_id
)
GROUP BY f.user_id, l.page_id;
```
