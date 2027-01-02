# 2284. Sender With Largest Word Count — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/sender-with-largest-word-count/

---

## Solution: Hash Map of Word Counts — O(total length) time, O(s) space

**Idea:** Because words are separated by exactly one space with no leading or trailing spaces, a message has `(number of spaces) + 1` words. Accumulate the word totals per sender in a hash map, then pick the sender with the largest total, breaking ties by the lexicographically larger name (plain code-point comparison, so uppercase letters sort before lowercase ones).

**Algorithm:**
1. For each message `i`, count its spaces and add `spaces + 1` to `wordsBySender[senders[i]]`.
2. Scan all `(sender, count)` pairs keeping the best pair so far.
3. A pair replaces the best one if its `count` is larger, or if the counts are equal and its name is lexicographically larger (ordinal comparison).
4. Return the best sender.

**Complexity:**

| | |
|---|---|
| Time | O(L) — `L` is the total length of all messages, plus the sender names (each at most 10 characters) |
| Space | O(s) — one map entry per distinct sender, `s <= n` |
