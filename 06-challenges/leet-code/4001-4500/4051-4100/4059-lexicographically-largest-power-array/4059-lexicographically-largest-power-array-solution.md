# 4059. Lexicographically Largest Power Array — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/lexicographically-largest-power-array/

---

## Solution: Greedy Block Splitting from the Highest Bit — O(15 * n) time, O(n) space

**Idea:** `power[0]` belongs to bit 14, `power[1]` to bit 13, and so on, so lexicographic order means maximizing bit 14 first, then bit 13, etc. Greedily maximizing each entry in turn is optimal; the only question is what freedom remains after each choice.

Maintain the elements as an **ordered list of blocks**: the order between blocks is already forced, while the order inside a block is still free. Initially there is a single block with all elements. For the current bit, walk the blocks from the front:

- a block in which **every** element has the bit keeps the prefix going, so its whole size is added to `power[i]` and we continue to the next block;
- at the first block where some element lacks the bit, the prefix must stop in this block. Putting the elements **with** the bit first gives the largest value, so add their count and split the block into `[with bit][without bit]` (the first part is omitted if empty). Every later block stays untouched.

If all blocks are fully set, the prefix is the whole array and `power[i] = n`. Any arrangement reaching the maximum must have exactly these elements in the prefix, so the split is forced and earlier entries stay unchanged. The number of blocks never exceeds 16.

**Algorithm:**
1. `blocks = [all of nums]`.
2. For `i = 0..14`, with `bit = 14 - i`: walk `blocks` as described, accumulate the prefix length into `power[i]`, and build the new block list with the single split.
3. Return `power`.

**Complexity:**

| | |
|---|---|
| Time | O(15 * n) — each of the 15 bits scans every element once |
| Space | O(n) — the blocks hold all elements |
