# 1892. Page Recommendations II

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/page-recommendations-ii/

---

## Problem Statement

Table: `Friendship`

```
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| user1_id      | int     |
| user2_id      | int     |
+---------------+---------+
```

`(user1_id, user2_id)` is the primary key (combination of columns with unique values) for this table.
Each row of this table indicates that the users `user1_id` and `user2_id` are friends.

Note that `user1_id < user2_id`.

Table: `Likes`

```
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| user_id     | int     |
| page_id     | int     |
+-------------+---------+
```

`(user_id, page_id)` is the primary key (combination of columns with unique values) for this table.
Each row of this table indicates that `user_id` likes `page_id`.

You are implementing a page recommendation system for a social media website. Your system will **recommend** a page to `user_id` if the page is **liked** by at least one friend of `user_id` and is **not liked** by `user_id`.

Write a solution to find all the possible **page recommendations** for every user. Each recommendation should appear as a row with the following columns:

- `user_id`: The ID of the user that your system is making the recommendation to.
- `page_id`: The ID of the page that will be recommended to `user_id`.
- `friends_likes`: The number of the friends of `user_id` that like `page_id`.

Return the result table in **any order**.

---

## Examples

**Example 1:**

```
Input:
Friendship table:
+----------+----------+
| user1_id | user2_id |
+----------+----------+
| 1        | 2        |
| 1        | 3        |
| 1        | 4        |
| 2        | 3        |
| 2        | 4        |
| 2        | 5        |
| 6        | 1        |
+----------+----------+

Likes table:
+---------+---------+
| user_id | page_id |
+---------+---------+
| 1       | 88      |
| 2       | 23      |
| 3       | 24      |
| 4       | 56      |
| 5       | 11      |
| 6       | 33      |
| 2       | 77      |
| 3       | 77      |
| 6       | 88      |
+---------+---------+

Output:
+---------+---------+---------------+
| user_id | page_id | friends_likes |
+---------+---------+---------------+
| 1       | 77      | 2             |
| 1       | 23      | 1             |
| 1       | 24      | 1             |
| 1       | 56      | 1             |
| 1       | 33      | 1             |
| 2       | 24      | 1             |
| 2       | 56      | 1             |
| 2       | 11      | 1             |
| 2       | 88      | 1             |
| 3       | 88      | 1             |
| 3       | 23      | 1             |
| 4       | 88      | 1             |
| 4       | 77      | 1             |
| 4       | 23      | 1             |
| 5       | 77      | 1             |
| 5       | 23      | 1             |
+---------+---------+---------------+

Explanation:
- User 1 (friends: 2, 3, 4, 6). Pages liked by friends: 23 (by 2), 24 (by 3), 56 (by 4), 33 (by 6), 77 (by 2 and 3), 88 (by 6). Page 88 is already liked by user 1, so recommend 23, 24, 56, 33, 77. Page 77 is liked by 2 friends.
- User 2 (friends: 1, 3, 4, 5). Pages liked by friends: 88 (by 1), 24 (by 3), 77 (by 3), 56 (by 4), 11 (by 5). Pages 23 and 77 are already liked by user 2, so recommend 88, 24, 56, 11.
- User 3 (friends: 1, 2). Pages liked by friends: 88 (by 1), 23 (by 2), 77 (by 2). Pages 24 and 77 are already liked by user 3, so recommend 88, 23.
- User 4 (friends: 1, 2). Pages liked by friends: 88 (by 1), 23 (by 2), 77 (by 2). Pages 56 are already liked by user 4, so recommend 88, 23, 77.
- User 5 (friends: 2). Pages liked by friends: 23 (by 2), 77 (by 2). Page 11 is already liked by user 5, so recommend 23, 77.
- User 6 (friends: 1). Pages liked by friends: 88 (by 1). Pages 33 and 88 — page 88 is already liked by user 6, so no new recommendations beyond 88. Wait, page 88 is liked by user 6, so it cannot be recommended.
```

---

## Constraints

- `1 <= user1_id, user2_id <= 1000`
- `user1_id < user2_id`
- No self-friendships exist.
- `(user1_id, user2_id)` is unique in the Friendship table.
- `1 <= user_id <= 1000` in the Likes table.
- `1 <= page_id <= 1000`
- Each `(user_id, page_id)` pair is unique in the Likes table.
