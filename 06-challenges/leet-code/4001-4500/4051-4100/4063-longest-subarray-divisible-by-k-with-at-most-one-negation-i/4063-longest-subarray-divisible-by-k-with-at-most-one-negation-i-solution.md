# 4063. Longest Subarray Divisible by K with At Most One Negation I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/

---

## Solution: Enumerate Subarrays with a Set of Negation Residues — O(n^2) time, O(n) space

**Idea:** Let `S` be the sum of a subarray. Negating an element `x` of it turns the sum into `S - 2x`, which is divisible by `k` exactly when `S ≡ 2x (mod k)`. So a subarray is valid iff `S ≡ 0 (mod k)` or `S mod k` equals `2x mod k` for some element `x` inside the subarray.

With `n <= 1000` we can afford to look at every subarray. Fix the left end `l` and extend the right end `r`, maintaining the running sum modulo `k` and a hash set of the residues `2 * nums[i] mod k` of the elements seen so far in the current subarray.

**Algorithm:**
1. For every start `l`, reset the running residue `S = 0` and an empty set `doubled`.
2. For every `r = l..n-1`:
   1. Update `S = (S + nums[r]) mod k` and add `(2 * nums[r]) mod k` to `doubled` (residues are normalised to `[0, k)`).
   2. If `S == 0` or `S` is in `doubled`, the subarray `nums[l..r]` is valid: update the answer with `r - l + 1`.
3. Return the best length (`0` if nothing was valid).

**Complexity:**

| | |
|---|---|
| Time | O(n^2) — `n^2 / 2` subarrays, each processed in O(1) expected time |
| Space | O(n) — the set holds at most `n` residues |
