# 1858. Longest Word With All Prefixes

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-word-with-all-prefixes/

---

## Problem Statement

Given an array of strings `words`, find the **longest** string in `words` such that every **prefix** of it is also in `words`.

- A **prefix** of a string `s` is any leading contiguous substring of `s` (not including `s` itself, but including every shorter prefix down to length 1).

If there is more than one valid string with the maximum length, return the **lexicographically smallest** one. If no such string exists, return `""`.

---

## Examples

**Example 1:**

```
Input:  words = ["k","ki","kir","kira","kiran"]
Output: "kiran"
Explanation: "kiran" has prefixes "k", "ki", "kir", "kira", all present in words.
```

**Example 2:**

```
Input:  words = ["a","banana","app","appl","ap","apply","apple"]
Output: "apple"
Explanation: "apple" and "apply" both have all their prefixes in words.
             "apple" is lexicographically smaller, so it is returned.
```

**Example 3:**

```
Input:  words = ["abc","bc","ab","qwe"]
Output: ""
Explanation: No word has all its prefixes in the list.
```

---

## Constraints

- `1 <= words.length <= 10^5`
- `1 <= words[i].length <= 10^5`
- `1 <= sum(words[i].length) <= 10^5`
- `words[i]` consists only of lowercase English letters.
