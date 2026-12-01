# 1891. Cutting Ribbons

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/cutting-ribbons/

---

## Problem Statement

You are given an integer array `ribbons`, where `ribbons[i]` represents the length of the `i`th ribbon, and an integer `k`. You may cut any of the ribbons into any number of segments of **positive integer** lengths, or perform no cuts at all.

- For example, if you have a ribbon of length `4`, you can:
  - Keep it as `[4]`
  - Cut it into one segment `[1, 3]`, `[2, 2]`, or `[3, 1]`
  - Cut it into two segments `[1, 1, 2]`, `[1, 2, 1]`, or `[2, 1, 1]`
  - Cut it into three segments `[1, 1, 1, 1]`

Your goal is to obtain `k` ribbon pieces all of the **same positive integer length**. You are allowed to throw away any excess ribbon as a result of cutting.

Return the **maximum** possible positive integer length that you can obtain `k` ribbon pieces of, or `0` if you cannot obtain `k` ribbon pieces of the same length.

---

## Examples

**Example 1:**
```
Input: ribbons = [9,7,5], k = 3
Output: 5
Explanation:
- Cut the first ribbon to two ribbons, one of length 5 and one of length 4. Count: 1
- Cut the second ribbon to two ribbons, one of length 5 and one of length 2. Count: 2
- Keep the third ribbon as is. Count: 3
Now you have 3 ribbons of length 5.
```

**Example 2:**
```
Input: ribbons = [7,5,9], k = 4
Output: 4
Explanation:
- Cut the first ribbon to two ribbons, one of length 4 and one of length 3. Count: 1
- Cut the second ribbon to one ribbon of length 4 and discard the remaining 1. Count: 2
- Cut the third ribbon to two ribbons, one of length 4 and one of length 5. Count: 3
- Cut the last ribbon (length 5) to one ribbon of length 4 and discard the remaining 1. Count: 4
Now you have 4 ribbons of length 4.
```

**Example 3:**
```
Input: ribbons = [5,7,9], k = 22
Output: 0
Explanation: You cannot obtain 22 ribbon pieces because the total length of the ribbons is 21.
```

---

## Constraints

- `1 <= ribbons.length <= 10^5`
- `1 <= ribbons[i] <= 10^5`
- `1 <= k <= 10^9`
