# 1894. Find the Student that Will Replace the Chalk

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/find-the-student-that-will-replace-the-chalk/

---

## Problem Statement

There are `n` students in a class numbered from `0` to `n - 1`. The teacher will give each student a problem starting with student number `0`, then student number `1`, and so on until the teacher reaches student number `n - 1`, after which the teacher restarts the process, starting with student number `0` again.

You are given a **0-indexed** integer array `chalk` and an integer `k`. There are initially `k` pieces of chalk. When the student number `i` is given a problem to solve, they use `chalk[i]` pieces of chalk to solve that problem. However, if the current number of chalk pieces is **strictly less** than `chalk[i]`, then the student number `i` will be asked to **replace** the chalk.

Return _the **index** of the student that will **replace** the chalk pieces_.

---

## Examples

**Example 1:**

```
Input: chalk = [5,1,5], k = 22
Output: 0
```

**Explanation:** The students go in rounds:
- Round 1: Student 0 uses 5 chalk → 17 left. Student 1 uses 1 → 16. Student 2 uses 5 → 11.
- Round 2: Student 0 uses 5 → 6. Student 1 uses 1 → 5. Student 2 uses 5 → 0.
- Round 3: Student 0 needs 5 but only 0 chalk remains → student 0 replaces chalk.

**Example 2:**

```
Input: chalk = [3,4,1,2], k = 25
Output: 1
```

**Explanation:**
- Round 1: 25 - 3 - 4 - 1 - 2 = 15
- Round 2: 15 - 3 - 4 - 1 - 2 = 5
- Round 3: 5 - 3 = 2 remaining; student 1 needs 4 but only 2 left → student 1 replaces chalk.

---

## Constraints

- `chalk.length == n`
- `1 <= n <= 10^5`
- `1 <= chalk[i] <= 10^5`
- `1 <= k <= 10^9`
