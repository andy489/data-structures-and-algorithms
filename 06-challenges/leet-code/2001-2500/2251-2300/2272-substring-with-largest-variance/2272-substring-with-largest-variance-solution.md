# 2272. Substring With Largest Variance — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/substring-with-largest-variance/

---

## Solution: Kadane for Every Ordered Pair of Letters — O(26² · n) time, O(1) space

**Idea:** Fix an ordered pair of distinct letters `(a, b)`: `a` is the "major" letter (`+1`) and `b` the "minor" letter (`-1`). The variance of a substring for this pair is `countA - countB`, valid only if the substring contains at least one `b`. Maximising this over substrings is a Kadane-style maximum-subarray scan with two twists:
- The answer is only updated while the current window contains at least one `b` (`minor > 0`).
- When `minor > major` the current window has a negative score and is dropped, but only if another `b` still lies ahead (`remainingB > 0`), so a fresh window can still pick up a `b`. If no `b` remains, resetting would lose the `b`'s already counted, and keeping them lets later `a`'s still be paired with a window that contains a `b`.

The largest variance is the maximum over all ordered pairs. Letters absent from `s` are skipped.

**Algorithm:**
1. Count the occurrences of each letter in `s`.
2. For every ordered pair of distinct letters `(a, b)` that both occur in `s`:
   - Set `major = 0`, `minor = 0`, `remainingB = count[b]`.
   - For each character `ch` in `s`:
     - If `ch == a`, `major++`; otherwise if `ch == b`, `minor++` and `remainingB--`.
     - If `minor > 0`, update `best = max(best, major - minor)`.
     - If `minor > major` and `remainingB > 0`, reset `major = 0` and `minor = 0` (start a fresh window; a later `b` is still available).
3. Return `best`.

**Complexity:**

| | |
|---|---|
| Time | O(26² · n) — 650 ordered pairs, each a single linear scan |
| Space | O(1) — the 26-letter count array and a few counters |
