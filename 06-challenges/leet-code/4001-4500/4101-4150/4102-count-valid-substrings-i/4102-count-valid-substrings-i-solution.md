# 4102. Count Valid Substrings I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-valid-substrings-i/

---

## Solution: Last Occurrence of "abc" per End Index — O(n) time, O(1) space

**Idea:** Fix the end index `j`. A substring `s[i..j]` is valid exactly when it contains no occurrence of `"abc"`, i.e. when `i` is greater than the start of the latest `"abc"` that ends at or before `j`. So the number of valid substrings ending at `j` is `j - last`, where `last` is the start index of that latest occurrence (`-1` if there is none).

**Algorithm:**
1. Keep `last = -1` and `ans = 0`.
2. For each `j` from `0` to `n - 1`:
   - If `j >= 2` and `s[j-2..j] == "abc"`, set `last = j - 2`.
   - Add `j - last` to `ans`.
3. Return `ans` (use a 64-bit integer: it can reach about `n(n+1)/2 ≈ 5·10^9`).

For `"abc"`: `j=0` adds 1, `j=1` adds 2, `j=2` finds `"abc"` at 0 so `last = 0` and adds 2 → total 5.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass |
| Space | O(1) — two counters |
