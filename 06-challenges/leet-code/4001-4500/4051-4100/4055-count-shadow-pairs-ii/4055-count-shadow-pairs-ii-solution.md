# 4055. Count Shadow Pairs II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-shadow-pairs-ii/

---

## Solution: Divide and Conquer on Indices + Fenwick Tree — O(n log² n) time, O(n) space

**Idea:** Split the index range at `mid`. Pairs entirely inside one half are counted recursively; the work is in the pairs with `i` in the left half and `j` in the right half. Write `a = nums[i]` and `b = nums[j]`. The elements strictly between `i` and `j` are the elements of `(i, mid]` together with the elements of `[mid + 1, j)`, so the "no value strictly between `a` and `b`" condition splits into two independent parts:

- `succ(i)` = the smallest value **greater than** `a` among `nums(i..mid]` (or infinity). It must not be inside `(a, b)`, i.e. `b <= succ(i)`.
- `pred(j)` = the largest value **smaller than** `b` among `nums[mid+1..j)` (or minus infinity). It must not be inside `(a, b)`, i.e. `pred(j) <= a`.

So a cross pair is a shadow pair exactly when `pred(j) <= a < b <= succ(i)`. Counting those pairs:

`#(pred(j) <= a < b) - #(a >= pred(j) and succ(i) < b)`

because the pairs with `a` in `[pred(j), b)` but `succ(i) < b` are the only ones violating `b <= succ(i)`. The first term is a binary search in the sorted left values; the second is an offline 2D dominance count.

`succ` and `pred` are found with a doubly linked list over the half sorted by value: deleting indices one by one (left half from the smallest index up, right half from the largest index down) leaves exactly the set `(i, mid]` or `[mid+1, j)`. Ties are ordered by index descending so that the neighbour in the list is always a strictly greater (resp. strictly smaller) value. Values are replaced by their ranks so a Fenwick tree can be indexed by them.

**Algorithm:**
1. Compress the values into ranks `0..m-1`; use rank `m` as infinity for `succ` and `-1` for a missing `pred`.
2. `solve(lo, hi)`: if `lo >= hi` return 0. Let `mid = (lo + hi) / 2` and start with `solve(lo, mid) + solve(mid + 1, hi)`.
3. Sort the left half by `(rank, -index)`, link it into a list and compute `succ[i]` for `i = lo..mid`, deleting `i` after its query.
4. Sort the right half the same way and compute `pred[j]` for `j = hi..mid+1`, deleting `j` after its query.
5. For each `j`, add `#(left ranks in [pred[j], rank[j]))` using two binary searches over the sorted left ranks.
6. Sort the left indices by `succ` and the right indices by rank. Sweep the right ones in increasing rank, adding `rank[i]` to the Fenwick tree for every left `i` with `succ[i] < rank[j]`; subtract the number of added ranks that are `>= pred[j]`. Undo the additions afterwards.
7. Return the total (64-bit).

**Complexity:**

| | |
|---|---|
| Time | O(n log² n) — `log n` recursion levels, each level sorts and does Fenwick work in `O(n log n)` |
| Space | O(n) — ranks, `succ`/`pred`, list links, Fenwick tree and per-level temporary arrays |
