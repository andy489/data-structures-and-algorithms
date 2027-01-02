# 4106. Find Mismatched Segments Between Two Strings — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/find-mismatched-segments-between-two-strings/

---

## Solution: Single Pass over Mismatch Runs — O(n) time, O(n) space

**Idea:** A mismatched segment is just a maximal run of consecutive indices `i` where `s1[i] != s2[i]`. Scan the strings once; skip matching positions, and when a mismatch starts, extend the run as far as it goes and record the two substrings.

**Algorithm:**
1. Set `i = 0` and an empty result list.
2. While `i < n`:
   - If `s1[i] == s2[i]`, increment `i` and continue.
   - Otherwise remember `start = i` and advance `i` while `i < n` and `s1[i] != s2[i]`.
   - Append `[s1[start..i), s2[start..i)]` to the result.
3. Return the result (empty if there were no mismatches). Segments come out in increasing order of start index.

For `s1 = "earth"`, `s2 = "empty"`: index 0 matches; indices 1-2 mismatch, giving `["ar","mp"]`; index 3 matches; index 4 mismatches, giving `["h","y"]`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — each index is visited once |
| Space | O(n) — the output substrings (O(1) extra beyond the output) |
