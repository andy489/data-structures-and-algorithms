// https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/

// Solution: Total XOR Case Analysis — O(n) time, O(1) space
class Solution {
    public int longestSubsequence(int[] nums) {
        int total = 0;
        boolean hasNonZero = false;
        for (int x : nums) {
            total ^= x;
            if (x != 0) {
                hasNonZero = true;
            }
        }
        if (total != 0) {
            return nums.length;
        }
        return hasNonZero ? nums.length - 1 : 0;
    }
}
