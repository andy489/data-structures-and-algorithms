# 3703. Remove K-Balanced Substrings — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/remove-k-balanced-substrings/

---

## Solution: Stack of Runs — O(n) time, O(n) space

**Idea:** This is the classic "remove adjacent matched groups" stack problem. Two different k-balanced substrings can never overlap, so the order of removals does not matter and we can remove a group the moment it is completed while scanning left to right. Keep a stack of runs `(char, count)` of equal consecutive characters. A k-balanced substring ends exactly when a run of `')'` reaches length `k` while the run directly below it is a run of `'('` of length at least `k`: the last `k` opening characters of that run together with the `k` closing ones form `'(' * k + ')' * k`. Removing them shrinks the `'('` run by `k` and pops the `')'` run; if the `'('` run becomes empty it is popped as well, so its neighbours become adjacent again.

**Algorithm:**
1. Keep two parallel arrays `runChar` and `runCount` and a `top` pointer.
2. For each character `c`: if it equals the top run's character, increase that run's count; otherwise push a new run `(c, 1)`.
3. If `c == ')'`, the top run has count `k`, and the run below is `'('` with count `>= k`: subtract `k` from the `'('` run, pop the `')'` run, and pop the `'('` run too if its count became `0`.
4. At the end, expand the remaining runs into the answer string.

For `s = "(())"`, `k = 1`: runs `(` `1`, then `(` `2`, then `)` reaches count `1` with `(` `2` below, giving `(` `1`; the last `)` again matches, leaving an empty stack and the answer `""`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — each character is pushed or counted once and each run is popped at most once |
| Space | O(n) — the stack of runs and the output string |
