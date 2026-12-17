# 3872. Longest Arithmetic Sequence After Changing At Most One Element — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/

---

## Solution: Prefix/Suffix Runs — O(n) time, O(n) space

**Idea:** The replaced element `nums[i]` splits the final subarray into a part ending at `i - 1` and a part starting at `i + 1`. Precompute the longest arithmetic run ending at each index (`left`) and starting at each index (`right`), then try every `i` as the replaced element.

**Algorithm:**
1. `left[i]` = longest arithmetic subarray ending at `i` (`left[0] = 1`, `left[1] = 2`; extend by one when the last two differences match, otherwise reset to `2`).
2. `right[i]` = the mirror image, computed right to left.
3. Start with `max(left, right)` (no replacement needed).
4. For each `i`, consider replacing `nums[i]`:
   - **Extend left:** `left[i - 1] + 1` — `nums[i]` is set to continue the run ending at `i - 1`.
   - **Extend right:** `right[i + 1] + 1` — `nums[i]` is set to continue the run starting at `i + 1`.
   - **Join both sides:** the common difference must be `d = (nums[i + 1] - nums[i - 1]) / 2`, so `nums[i + 1] - nums[i - 1]` must be even (the replacement must be an integer). The left part has length `left[i - 1]` if its difference equals `d`, otherwise just `1` (only `nums[i - 1]`); likewise for the right part. Candidate: `l + r + 1`.
5. Return the maximum.

For `[9,7,5,10,1]`, replacing index 3: `d = (1 - 5) / 2 = -2`, left run `[9,7,5]` has difference `-2` (length 3), right part is just `[1]` (length 1) → `3 + 1 + 1 = 5`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — three linear passes |
| Space | O(n) — `left` and `right` arrays |
