# 4072. Maximum Alternating Subarray Sum With One Deletion — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/

---

## Solution: Dynamic Programming over Sign and Deletion State — O(n) time, O(1) space

**Idea:** A chosen subarray of the array after one deletion is either a plain subarray of `nums`, or a subarray of `nums` with one element removed from strictly inside it (deleting an element at an end of the subarray, or outside it, is the same as choosing a smaller plain subarray). The first element of the chosen subarray gets sign `+`, and signs alternate along the kept elements.

Track, for subarrays ending at index `i` with `nums[i]` kept:
- `noDel[i][0]` / `noDel[i][1]` — best alternating sum with no deletion, where `nums[i]` has sign `+` / `-`;
- `del[i][0]` / `del[i][1]` — the same, but one element strictly inside the subarray was skipped.

Transitions (`x = nums[i]`, `-inf` means "impossible"):
- `noDel[i][0] = max(x, noDel[i-1][1] + x)` — start a new subarray at `i`, or extend one whose last sign was `-`;
- `noDel[i][1] = noDel[i-1][0] - x`;
- `del[i][0] = max(del[i-1][1], noDel[i-2][1]) + x` — the deletion happened earlier, or `nums[i-1]` is the deleted element;
- `del[i][1] = max(del[i-1][0], noDel[i-2][0]) - x`.

The answer is the maximum over every state at every index.

**Algorithm:**
1. Initialise all states to a very negative value (`-inf`).
2. For each `i`, compute the four states above from the previous two indices (keeping only `noDel` of `i-2` and both tables of `i-1`).
3. Update the global maximum with the four values.
4. Return the maximum. Values reach about `10^10`, so 64-bit integers are needed.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass with a constant number of state updates per element |
| Space | O(1) — only the last two positions' states are kept |
