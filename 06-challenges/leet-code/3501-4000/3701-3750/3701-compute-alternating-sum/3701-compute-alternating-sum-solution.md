# 3701. Compute Alternating Sum — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/compute-alternating-sum/

---

## Solution: Single Pass — O(n) time, O(1) space

**Idea:** The alternating sum is defined directly by the parity of the index: elements at even indices are added and elements at odd indices are subtracted. One left-to-right pass with a running total is enough.

**Algorithm:**
1. Start with `sum = 0`.
2. For each index `i`, add `nums[i]` to `sum` if `i` is even, otherwise subtract it.
3. Return `sum`.

For `nums = [1,3,5,7]` the running total is `1`, `-2`, `3`, `-4`, so the answer is `-4`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — each element is visited once |
| Space | O(1) — only one running total |
