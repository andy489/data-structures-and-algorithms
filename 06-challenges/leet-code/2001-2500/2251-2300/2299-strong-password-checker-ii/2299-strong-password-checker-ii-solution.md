# 2299. Strong Password Checker II — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/strong-password-checker-ii/

---

## Solution: Single Pass with Flags — O(n) time, O(1) space

**Idea:** Reject immediately if the length is under 8. Then scan the password once, tracking whether a lowercase letter, an uppercase letter, a digit and a special character have each been seen, and returning `false` as soon as two equal characters are adjacent. The password is strong if all four flags end up set.

**Algorithm:**
1. If `n < 8`, return `false`.
2. For each index `i`:
   - If `i > 0` and `password[i] == password[i - 1]`, return `false`.
   - Set the matching flag: lowercase, uppercase, digit, or special (a character in `"!@#$%^&*()-+"`).
3. Return `true` only if all four flags are set.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the password (special-character lookup is O(1) on a 12-character set) |
| Space | O(1) — four boolean flags and a constant-size special-character set |
