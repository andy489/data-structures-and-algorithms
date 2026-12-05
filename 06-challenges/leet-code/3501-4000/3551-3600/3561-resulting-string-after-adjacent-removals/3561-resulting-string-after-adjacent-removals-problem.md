# 3561. Resulting String After Adjacent Removals

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/resulting-string-after-adjacent-removals/

---

## Problem Statement

You are given a string `s` consisting of lowercase English letters.

You **must** repeatedly perform the following operation while the string `s` has **at least** two **consecutive** characters:

- Remove the **leftmost** pair of **adjacent** characters in the string that are **consecutive** in the alphabet, in either order (e.g., `'a'` and `'b'`, or `'b'` and `'a'`).
- Shift the remaining characters to the left to fill the gap.

Return the resulting string after no more operations can be performed.

**Note:** Consider the alphabet as circular, thus `'a'` and `'z'` are consecutive.

---

## Examples

**Example 1:**
```
Input:  s = "abc"
Output: "c"
```
*Remove `"ab"` → `"c"`. No further operations possible.*

**Example 2:**
```
Input:  s = "adcb"
Output: ""
```
*Remove `"dc"` → `"ab"`. Remove `"ab"` → `""`. No further operations possible.*

**Example 3:**
```
Input:  s = "zadb"
Output: "db"
```
*Remove `"za"` → `"db"`. No further operations possible.*

---

## Constraints

- `1 <= s.length <= 10^5`
- `s` consists only of lowercase English letters.
