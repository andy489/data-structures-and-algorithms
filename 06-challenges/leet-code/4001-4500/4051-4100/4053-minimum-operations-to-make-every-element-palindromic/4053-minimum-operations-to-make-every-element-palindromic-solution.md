# 4053. Minimum Operations to Make Every Element Palindromic — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/

---

## Solution: Precomputed Palindromes by Parity + Binary Search — O((P + n) log P) time, O(P) space

**Idea:** Every operation changes a number by exactly 2, so `nums[i]` can only become a number of the same parity, and reaching a target `p` costs `|p - nums[i]| / 2`. Elements are independent, so for each one we need the nearest positive palindrome of the same parity. There are only about `2 * 10^5` palindromes up to `10^9` (plus the 10-digit ones just above it), so all of them are generated once, in increasing order, and split into an even list and an odd list. The nearest candidate from the matching list is found with a binary search; only the first palindrome not smaller than `x` and the one right before it can be optimal.

**Algorithm:**
1. For every half `h` of 1 to 5 digits, build the odd-length palindrome (mirror without repeating the middle digit) and the even-length palindrome (mirror the whole half). Iterating lengths, then halves, in increasing order yields the palindromes already sorted, up to 10 digits.
2. Put each palindrome into the `even` or the `odd` list according to its parity.
3. For each `x` in `nums`, choose the list with the same parity as `x` and binary search for the first palindrome `>= x`.
4. The cost is the smaller of `(ceil - x) / 2` and `(x - floor) / 2` over the existing neighbours; add it to the total (64-bit).
5. Return the total.

**Complexity:**

| | |
|---|---|
| Time | O(P + n log P) — `P` is about `3 * 10^5` palindromes to generate, then one binary search per element |
| Space | O(P) — the two sorted palindrome lists |
