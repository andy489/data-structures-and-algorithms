# 1859. Sorting the Sentence

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/sorting-the-sentence/

---

## Problem Statement

A **sentence** is a list of words that are separated by a single space with no leading or trailing spaces. Each word consists of lowercase and uppercase English letters only.

A sentence can be **shuffled** by appending the **1-indexed position** of each word to it, then rearranging the words in the sentence.

- For example, the sentence `"This is a sentence"` can be shuffled as `"sentence4 a3 is2 This1"` or `"is2 sentence4 This1 a3"`.

Given a **shuffled sentence** `s` containing no more than 9 words, reconstruct and return the original sentence.

---

## Examples

**Example 1:**
```
Input: s = "is2 sentence4 This1 a3"
Output: "This is a sentence"
Explanation: Sort the words in s to their original positions:
"This1" -> "This" at position 1
"is2" -> "is" at position 2
"a3" -> "a" at position 3
"sentence4" -> "sentence" at position 4
Then join: "This is a sentence"
```

**Example 2:**
```
Input: s = "Myself2 Me1 I4 and3"
Output: "Me Myself and I"
Explanation: Sort the words in s to their original positions:
"Me1" -> "Me" at position 1
"Myself2" -> "Myself" at position 2
"and3" -> "and" at position 3
"I4" -> "I" at position 4
Then join: "Me Myself and I"
```

---

## Constraints

- `2 <= s.length <= 200`
- `s` consists of lowercase and uppercase English letters, spaces, and digits from `1` to `9`.
- The number of words in `s` is between `1` and `9`.
- The words in `s` are separated by a single space.
- `s` contains no leading or trailing spaces.
- Each word has exactly one appended digit indicating its original 1-indexed position.
