// https://leetcode.com/problems/count-consistent-subarrays-i/

// Solution: Brute Force with Running AND and Minimum — O(n^2) time, O(1) space
public class Solution {
    public int CountConsistent(int[] nums) {
        int n = nums.Length;
        int count = 0;
        for (int i = 0; i < n; i++) {
            int and = nums[i];
            int mn = nums[i];
            for (int j = i; j < n; j++) {
                and &= nums[j];
                mn = Math.Min(mn, nums[j]);
                if (and == mn) {
                    count++;
                }
            }
        }
        return count;
    }
}
