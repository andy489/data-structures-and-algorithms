# 1900. The Earliest and Latest Rounds Where Players Compete

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/

---

## Problem Statement

There is a tournament where `n` players stand in a single row, numbered `1` to `n`. In each round, the `i`-th player from the front competes against the `i`-th player from the back. The winner advances; if `n` is odd, the middle player automatically advances.

Given `n`, `firstPlayer`, and `secondPlayer`, return a 0-indexed integer array `[earliest, latest]` where:
- `earliest` is the **earliest** possible round they can compete against each other.
- `latest` is the **latest** possible round they can compete against each other.

---

## Examples

**Example 1:**
```
Input:  n = 11, firstPlayer = 2, secondPlayer = 4
Output: [3, 4]
```

**Example 2:**
```
Input:  n = 5, firstPlayer = 1, secondPlayer = 5
Output: [1, 1]
```

---

## Constraints

- `2 <= n <= 28`
- `1 <= firstPlayer < secondPlayer <= n`
