# 2288. Apply Discount to Prices — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/apply-discount-to-prices/

---

## Solution: Split Words + Exact Cent Arithmetic — O(L) time, O(L) space

**Idea:** Split the sentence into words and rewrite only the words that are prices, i.e. a `'$'` followed by one or more digits and nothing else. Floating point would risk rounding errors, so work in integer **cents**: the discounted price is `price * (100 - discount) / 100`, hence in cents it is exactly `price * (100 - discount)`. A price has at most 10 digits (below `10^10`), so the product stays below `10^12` and fits in a 64-bit integer (`long` in Java/C#). Printing the cents as `cents / 100`, a dot, and `cents % 100` padded to two digits gives exactly two decimal places with no rounding at all. In JavaScript `10^12` is still far below `2^53`, so plain numbers are safe.

**Algorithm:**
1. Split `sentence` on single spaces.
2. For each word, check `word.length > 1`, `word[0] == '$'` and that all remaining characters are digits. If not, keep the word unchanged.
3. Otherwise parse the digits as `price` and compute `cents = price * (100 - discount)`.
4. Replace the word with `"$" + (cents / 100) + "." + two-digit(cents % 100)`.
5. Join the words with single spaces.

**Complexity:**

| | |
|---|---|
| Time | O(L) — each character of the sentence is inspected a constant number of times (`L = sentence.length`) |
| Space | O(L) — the words and the output string |
