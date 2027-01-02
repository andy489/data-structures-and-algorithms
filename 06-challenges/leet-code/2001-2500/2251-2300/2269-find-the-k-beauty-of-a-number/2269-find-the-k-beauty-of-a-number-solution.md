# 2269. Find the K-Beauty of a Number — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/find-the-k-beauty-of-a-number/

---

## Solution: Sliding Window over the Digit String — O(d · k) time, O(d) space

**Idea:** `num` has at most 10 digits (`d <= 10`), so we can simply convert it to a string and examine every window of length `k`. Parse each window as an integer (leading zeros are fine when parsing); it is a divisor only if it is non-zero and `num` is divisible by it. A `k`-digit value of a number `<= 10^9` fits in a 32-bit integer.

**Algorithm:**
1. Let `s` be the decimal string of `num` and `count = 0`.
2. For each start index `i` from `0` to `len(s) - k`:
   - Parse `s[i .. i + k - 1]` into an integer `sub`.
   - If `sub != 0` and `num % sub == 0`, increment `count`.
3. Return `count`.

**Complexity:**

| | |
|---|---|
| Time | O(d · k) — at most `d - k + 1` windows, each parsed in O(k), with `d <= 10` the number of digits |
| Space | O(d) — the digit string and one substring |

---

## Solution 2: Arithmetic Windows (No Strings) — O(d) time, O(1) space

**Idea:** A window of `k` digits that ends `i` digits before the right end of `num` equals `(num / 10^i) % 10^k`. Count the digits `d` of `num` and extract each of the `d - k + 1` windows with integer division and modulo, so no string is needed.

**Algorithm:**
1. Compute `d`, the number of digits of `num`, and `mod = 10^k` (as a 64-bit value).
2. Set `rest = num` and `count = 0`.
3. Repeat `d - k + 1` times:
   - `sub = rest % mod`; if `sub != 0` and `num % sub == 0`, increment `count`.
   - `rest = rest / 10` (drop the last digit).
4. Return `count`.

**Complexity:**

| | |
|---|---|
| Time | O(d) — `d - k + 1` windows, each O(1), with `d <= 10` |
| Space | O(1) — a few integers |
