# 4142. Smallest Balanced Split Queries

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/smallest-balanced-split-queries/

---

## Problem Statement

You are given a string `s` of length `n` consisting of lowercase English letters, and an array of strings `queries`, where `queries[j] = "cjdj"` is a string of two characters with `cj <= dj`.

For a query `queries[j]`, only letters that fall in the range from `cj` to `dj` **inclusive** are counted. Every other letter of `s` is **ignored**.

An index `i`, where `0 <= i < n - 1`, is a **balanced split** for that query if the number of **distinct** letters in the substring `s[0..i]` **equals** the number of **distinct** letters in the substring `s[i + 1..n - 1]`.

Return an integer array `ans`, where `ans[j]` is the **smallest** balanced split for `queries[j]`, or -1 if none exists.

---

## Examples

**Example 1:**
```
Input:  s = "abcba", queries = ["ac","aa","bb","yz"]
Output: [-1,0,1,0]
Explanation:
Ignored letters are shown as _.

Query "ac": no split works.
  i = 0: s[0..i] = "a",    left count = 1, s[i+1..n-1] = "bcba", right count = 3
  i = 1: s[0..i] = "ab",   left count = 2, s[i+1..n-1] = "cba",  right count = 3
  i = 2: s[0..i] = "abc",  left count = 3, s[i+1..n-1] = "ba",   right count = 2
  i = 3: s[0..i] = "abcb", left count = 3, s[i+1..n-1] = "a",    right count = 1
  Answer: -1
Query "aa": i = 0, s[0..i] = "a", left count = 1, s[i+1..n-1] = "___a", right count = 1. Answer: 0
Query "bb": i = 1, s[0..i] = "_b", left count = 1, s[i+1..n-1] = "_b_", right count = 1. Answer: 1
Query "yz": i = 0, s[0..i] = "_", left count = 0, s[i+1..n-1] = "____", right count = 0. Answer: 0
Thus, ans = [-1, 0, 1, 0].
```

**Example 2:**
```
Input:  s = "aabbc", queries = ["ac","ab","cc","dz"]
Output: [2,1,-1,0]
Explanation:
Query "ac": i = 2, s[0..i] = "aab", left count = 2, s[i+1..n-1] = "bc", right count = 2. Answer: 2
Query "ab": i = 1, s[0..i] = "aa", left count = 1, s[i+1..n-1] = "bb_", right count = 1. Answer: 1
Query "cc": for i = 0, 1, 2, 3 the left count is 0 and the right count is 1. Answer: -1
Query "dz": i = 0, s[0..i] = "_", left count = 0, s[i+1..n-1] = "____", right count = 0. Answer: 0
Thus, ans = [2, 1, -1, 0].
```

**Example 3:**
```
Input:  s = "ab", queries = ["ab","aa","yz"]
Output: [0,-1,0]
Explanation:
Query "ab": i = 0, s[0..i] = "a", left count = 1, s[i+1..n-1] = "b", right count = 1. Answer: 0
Query "aa": i = 0, s[0..i] = "a", left count = 1, s[i+1..n-1] = "_", right count = 0. Answer: -1
Query "yz": i = 0, s[0..i] = "_", left count = 0, s[i+1..n-1] = "_", right count = 0. Answer: 0
Thus, ans = [0, -1, 0].
```

---

## Constraints

- `2 <= n == s.length <= 10^5`
- `s` consists of lowercase English letters.
- `1 <= queries.length <= 10^5`
- `queries[j].length == 2`
- `queries[j]` consists of lowercase English letters.
- `queries[j][0] <= queries[j][1]`
