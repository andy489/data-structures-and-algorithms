// https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/

// Solution: Total XOR Case Analysis — O(n) time, O(1) space
public class Solution {
    public int LongestSubsequence(int[] nums) {
        int total = 0;
        bool hasNonZero = false;
        foreach (int x in nums) {
            total ^= x;
            if (x != 0) {
                hasNonZero = true;
            }
        }
        if (total != 0) {
            return nums.Length;
        }
        return hasNonZero ? nums.Length - 1 : 0;
    }
}
