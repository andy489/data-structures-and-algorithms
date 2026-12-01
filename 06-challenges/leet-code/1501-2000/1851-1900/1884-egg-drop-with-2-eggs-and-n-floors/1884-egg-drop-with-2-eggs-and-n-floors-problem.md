# 1884. Egg Drop With 2 Eggs and N Floors

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/

---

## Problem Statement

You are given two identical eggs and you have access to a building with `n` floors labeled from `1` to `n`.

You know that there exists a floor `f` where `0 <= f <= n` such that any egg dropped at a floor **higher** than `f` will **break**, and any egg dropped **at or below** floor `f` will **not break**.

In each move, you may take an **unbroken** egg and drop it from any floor `x` (where `1 <= x <= n`). If the egg breaks, you can no longer use it. However, if the egg does not break, you may **reuse** it in future moves.

Return the **minimum number of moves** that you need to determine **with certainty** what the value of `f` is.

---

## Examples

**Example 1:**

```
Input: n = 2
Output: 2
Explanation: We can drop the first egg from floor 1:
- If it breaks, we know that f = 0.
- Otherwise, drop it from floor 2. If it breaks, we know f = 1. If not, f = 2.
Hence, we need at minimum 2 moves to determine f with certainty.
```

**Example 2:**

```
Input: n = 100
Output: 14
Explanation: One optimal strategy is:
- Drop the first egg from floor 14. If it breaks, we linearly check floors 1–13 (13 more moves, 14 total).
- If not, drop from floor 27 (14+13). If it breaks, check floors 15–26 (12 more moves, 14 total).
- Continue: floors 39, 50, 60, 69, 77, 84, 90, 95, 99, 100.
14*(14+1)/2 = 105 >= 100, so 14 moves suffice.
```

---

## Constraints

- `1 <= n <= 1000`
