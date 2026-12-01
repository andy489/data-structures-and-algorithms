# 1852. Distinct Numbers in Each Subarray — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/distinct-numbers-in-each-subarray/

---

## Solution: Sliding Window with Frequency Map — O(n) time, O(n) space

**Idea:** Maintain a fixed-size window of length `k` as it slides from left to right. Track the frequency of each element in the current window and a counter for the number of elements whose frequency is positive (distinct count). When the window slides by one position, add the new right element and remove the leftmost element, updating the distinct counter only when a frequency crosses zero.

**Algorithm:**
1. Initialize a frequency array `freq` of size `10^5 + 1` and a `distinct` counter.
2. Process the first window `nums[0..k-1]`: for each element, if its frequency was 0 before incrementing, increment `distinct`. Record `distinct` as `ans[0]`.
3. For each new index `i` from `k` to `n - 1`:
   - Add `nums[i]` to the window: if `freq[nums[i]]` was 0, increment `distinct`; then increment `freq[nums[i]]`.
   - Remove `nums[i - k]` from the window: decrement `freq[nums[i - k]]`; if it becomes 0, decrement `distinct`.
   - Record `distinct` as `ans[i - k + 1]`.
4. Return `ans`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single pass over the array with O(1) per step |
| Space | O(n) — output array of size n - k + 1; frequency array is O(max value) = O(10^5) ≈ O(1) relative to input |
