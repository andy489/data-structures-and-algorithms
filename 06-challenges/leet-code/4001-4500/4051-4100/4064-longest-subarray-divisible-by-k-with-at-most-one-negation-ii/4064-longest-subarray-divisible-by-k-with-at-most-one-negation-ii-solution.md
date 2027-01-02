# 4064. Longest Subarray Divisible by K with At Most One Negation II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/

---

## Solution: Prefix Residues with Lazily Paired Negation Classes — O(n + k^2) time, O(n + k) space

**Idea:** Let `P[t]` be the prefix sums modulo `k`. The subarray `nums[l..r-1]` (prefix indices `l < r`) with element `m` (`l <= m < r`) negated is divisible by `k` iff

`P[r] - P[l] - 2 * nums[m] ≡ 0 (mod k)`, i.e. `P[r] ≡ P[l] + 2 * nums[m] (mod k)`.

Without negation the condition is simply `P[r] ≡ P[l]`, handled by remembering the **first occurrence** `first[res]` of every residue (the earliest `l` is the best).

For the negation case keep `best[D]` = the smallest `l` such that some `m >= l` already processed satisfies `P[l] + 2 * nums[m] ≡ D`. Then at position `r` the candidate length is `r - best[P[r]]`.

The naive update (pair every element `m` with every known residue) costs `O(n * k)`. The trick is that only the **first occurrence** of each residue matters as `l`, and only the class `c = 2 * nums[m] mod k` of the element matters as `m`. So:

- Residues are "activated" in the order of their first occurrence (`order[]`, at most `k` of them).
- For every class `c` we store `ptr[c]`, the number of activated residues already paired with `c`. When an element of class `c` shows up, it only needs to be paired with residues activated since then (`order[ptr[c]..cnt-1]`), because pairing with the earlier ones produced the same `D` with the same `l` before (`m` is larger now, which changes nothing, since the constraint is just `l <= m`).

Each (class, residue) pair is therefore processed at most once: at most `k * k` pair operations in total plus `O(n)`.

**Algorithm:**
1. Prefix residue `P[0] = 0`; activate residue `0` (`first[0] = 0`). All `best[]` entries are `-1`, all `ptr[]` are `0`.
2. For `r = 1..n`:
   1. Take `m = r - 1`, `c = (2 * nums[m]) mod k`. For each activated residue `res` in `order[ptr[c]..cnt-1]`, set `D = (res + c) mod k` and `best[D] = min(best[D], first[res])`. Then `ptr[c] = cnt`.
   2. Compute `P[r]`; if it was never seen, record `first[P[r]] = r` and append it to `order`.
   3. Update the answer with `r - first[P[r]]` (no negation) and, if `best[P[r]] != -1`, with `r - best[P[r]]` (one negation).
3. Return the answer (`0` if no valid subarray exists).

Step 1 runs before `P[r]` is activated, so only starts `l <= m = r - 1` are used, which guarantees the negated element lies inside the subarray.

**Complexity:**

| | |
|---|---|
| Time | O(n + k^2) — each (element class, residue) pair is handled once; with `k <= 3000` this is about `9 * 10^6` operations |
| Space | O(n + k) — the input plus arrays of size `k` (`first`, `best`, `ptr`, `order`) |
