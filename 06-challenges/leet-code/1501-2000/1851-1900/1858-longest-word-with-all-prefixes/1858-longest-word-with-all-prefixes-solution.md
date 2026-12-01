# 1858. Longest Word With All Prefixes — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-word-with-all-prefixes/

---

## Solution: Trie — O(n·L) time, O(n·L) space

**Idea:** Build a Trie from all words, marking each node that completes a word. A word qualifies if and only if every node along its path from the root is marked as a word-end. After inserting all words, scan each word and walk the trie: if any intermediate node is not an end-of-word, the word fails. Among all qualifying words, track the longest (breaking ties lexicographically).

**Algorithm:**
1. Allocate a flat 2-D trie array of size `(totalChars + 1) × 26` and a boolean `isEnd` array.
2. Insert every word into the trie, marking `isEnd[node] = true` at the terminal node.
3. For each word, traverse the trie character by character. If any node along the path (before the final character) is not marked `isEnd`, the word is invalid — return `""` for it.
4. Among valid words, keep the one with maximum length; on ties, keep the lexicographically smaller one.

**Complexity:**

| | |
|---|---|
| Time | O(n·L) — inserting and querying each of the n words of average length L |
| Space | O(n·L) — trie nodes proportional to total characters across all words |

---

## Solution 2: Hash Set — O(n·L) time, O(n·L) space

**Idea:** Store all words in a `HashSet`. For each word, check every proper prefix (`word[0..1]`, `word[0..2]`, …, `word[0..len-1]`) against the set. This is simpler to implement and has the same asymptotic complexity, but may have a larger constant due to string hashing.

**Algorithm:**
1. Put all words into a set.
2. For each word, iterate over prefix lengths 1 to `len - 1`; if any prefix is absent from the set, skip the word.
3. Track the best qualifying word by length then lexicographic order.

**Complexity:**

| | |
|---|---|
| Time | O(n·L) — for each word, generate and hash up to L prefixes |
| Space | O(n·L) — the set stores all words |
