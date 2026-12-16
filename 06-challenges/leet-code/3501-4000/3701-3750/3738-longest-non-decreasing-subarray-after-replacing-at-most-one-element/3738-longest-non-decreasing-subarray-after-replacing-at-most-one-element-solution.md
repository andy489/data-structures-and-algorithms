# 3738. Longest Non-Decreasing Subarray After Replacing at Most One Element — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/

---

## Solution: Prefix / Suffix Run Lengths — O(n) time, O(n) space

**Idea:** The replaced element can be set to any integer, so it can always be made to fit one neighbour. Let `left[i]` be the length of the longest non-decreasing run ending at `i`, and `right[i]` the length of the longest non-decreasing run starting at `i`. If we replace `nums[i]`, the result is built from the run ending at `i - 1`, the replaced element, and the run starting at `i + 1`:

- If both neighbours exist and `nums[i-1] <= nums[i+1]`, a value in `[nums[i-1], nums[i+1]]` joins both runs: `left[i-1] + 1 + right[i+1]`.
- Otherwise only one side can be joined: `max(left[i-1], right[i+1]) + 1`.
- At the array ends, a missing neighbour counts as length `0`, which gives the same formulas.

Replacing nothing is never better than these candidates, because any run that has a neighbouring element can be extended by one by replacing that neighbour.

**Algorithm:**
1. Fill `left[]` in a forward pass and `right[]` in a backward pass.
2. For every index `i`, let `l = left[i-1]` (or `0`) and `r = right[i+1]` (or `0`).
3. If `l > 0`, `r > 0` and `nums[i-1] > nums[i+1]`, candidate is `max(l, r) + 1`; otherwise it is `l + r + 1`.
4. Return the maximum candidate (at least `1`).

**Complexity:**

| | |
|---|---|
| Time | O(n) — three linear passes |
| Space | O(n) — the `left` and `right` arrays |

---

## Solution 2: Run-by-Run Scan — O(n) time, O(1) space

**Idea:** Split the array into maximal non-decreasing runs. The replacement only matters at a boundary between two consecutive runs `A` (ending at index `e`) and `B` (starting at index `s = e + 1`), where `nums[e] > nums[s]`:

- Replacing `nums[s]` or `nums[e]` always extends one run by one: `|A| + 1` or `|B| + 1`.
- The two runs can be fully joined (`|A| + |B|`) if we can replace `nums[e]` (needs `|A| == 1` or `nums[e-1] <= nums[s]`) or replace `nums[s]` (needs `|B| == 1` or `nums[e] <= nums[s+1]`).

Only the previous run's length is needed, so no arrays are required.

**Algorithm:**
1. Walk the array run by run, tracking `prevLen` (length of the previous run).
2. For each run of length `curLen`, update the answer with `curLen`; if a previous run exists, also with `prevLen + 1`, `curLen + 1`, and `prevLen + curLen` when one of the join conditions holds.
3. Set `prevLen = curLen` and continue after the run.

**Complexity:**

| | |
|---|---|
| Time | O(n) — each element is visited once |
| Space | O(1) — a few integer variables |
