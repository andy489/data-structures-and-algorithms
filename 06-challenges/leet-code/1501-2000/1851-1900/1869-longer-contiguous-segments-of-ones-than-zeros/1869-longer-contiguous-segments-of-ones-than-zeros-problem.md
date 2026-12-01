# 1869. Longer Contiguous Segments of Ones than Zeros

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/

---

## Problem Statement

Given a binary string `s`, return `true` if the longest contiguous segment of `'1'`s is **strictly longer** than the longest contiguous segment of `'0'`s in `s`, or return `false` otherwise.

- For example, in `s = "110100010"` the longest continuous segment of `1`s has length `2`, and the longest continuous segment of `0`s has length `3`.

Note that if there are no `'0'`s, then the longest continuous segment of `'0'`s is considered to have length `0`. The same applies if there are no `'1'`s.

---

## Examples

**Example 1:**
```
Input: s = "1101"
Output: true
Explanation: The longest contiguous segment of '1's is "11", with length 2.
             The longest contiguous segment of '0's is "0", with length 1.
             Since 2 > 1, return true.
```

**Example 2:**
```
Input: s = "111000"
Output: false
Explanation: The longest contiguous segment of '1's is "111", with length 3.
             The longest contiguous segment of '0's is "000", with length 3.
             Since 3 is not strictly greater than 3, return false.
```

**Example 3:**
```
Input: s = "110100010"
Output: false
Explanation: The longest contiguous segment of '1's is "11", with length 2.
             The longest contiguous segment of '0's is "000", with length 3.
             Since 2 is not strictly greater than 3, return false.
```

---

## Constraints

- `1 <= s.length <= 100`
- `s[i]` is either `'0'` or `'1'`
