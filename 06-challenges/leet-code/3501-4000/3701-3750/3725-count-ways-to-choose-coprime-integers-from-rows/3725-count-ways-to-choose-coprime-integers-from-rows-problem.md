# 3725. Count Ways to Choose Coprime Integers from Rows

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/

---

## Problem Statement

You are given a `m x n` matrix `mat` of positive integers.

Return an integer denoting the number of ways to choose **exactly one** integer from each row of `mat` such that the **greatest common divisor** of all chosen integers is 1.

Since the answer may be very large, return it **modulo** `10^9 + 7`.

---

## Examples

**Example 1:**
```
Input:  mat = [[1,2],[3,4]]
Output: 3
Explanation:
- Chosen 1 (first row), 3 (second row): GCD = 1
- Chosen 1 (first row), 4 (second row): GCD = 1
- Chosen 2 (first row), 3 (second row): GCD = 1
- Chosen 2 (first row), 4 (second row): GCD = 2
3 of these combinations have a greatest common divisor of 1. Therefore, the answer is 3.
```

**Example 2:**
```
Input:  mat = [[2,2],[2,2]]
Output: 0
Explanation:
Every combination has a greatest common divisor of 2. Therefore, the answer is 0.
```

---

## Constraints

- `1 <= m == mat.length <= 150`
- `1 <= n == mat[i].length <= 150`
- `1 <= mat[i][j] <= 150`
