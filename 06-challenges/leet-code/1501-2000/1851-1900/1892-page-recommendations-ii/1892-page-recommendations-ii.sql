-- https://leetcode.com/problems/page-recommendations-ii/

-- Solution: Bidirectional Friendship Union + Left Anti-Join — O(F + L) time, O(F + L) space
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
