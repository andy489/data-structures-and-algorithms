# 2273. Find Resultant Array After Removing Anagrams — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/

---

## Solution: Single Pass with Sorted-Letters Key — O(n · L log L) time, O(n · L) space

**Idea:** Two words are anagrams exactly when their sorted letters are equal, so each word can be reduced to a canonical key. Deleting `words[i]` when it is an anagram of `words[i - 1]` does not change the key of the word that now precedes `words[i + 1]` (the deleted word had the same key as its predecessor). Hence the final array is obtained by scanning left to right and keeping a word only if its key differs from the key of the last kept word.

**Algorithm:**
1. Keep the result list `kept` and the key `prevKey` of the last kept word (initially none).
2. For each word, compute `key` = its letters sorted.
3. If `key != prevKey`, append the word to `kept` and set `prevKey = key`; otherwise skip it.
4. Return `kept`.

For `["abba","baba","bbaa","cd","cd"]` the keys are `aabb, aabb, aabb, cd, cd`, so only `"abba"` and `"cd"` are kept.

**Complexity:**

| | |
|---|---|
| Time | O(n · L log L) — `n` words of length at most `L`, each sorted once |
| Space | O(n · L) — the result list (O(L) for the current key) |
