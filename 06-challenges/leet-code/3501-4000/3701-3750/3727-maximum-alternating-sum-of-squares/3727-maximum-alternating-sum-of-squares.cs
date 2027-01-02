// https://leetcode.com/problems/maximum-alternating-sum-of-squares/

// Solution: Sort and Greedy Sign Assignment — O(n log n) time, O(n) space
public class Solution {
    public long MaxAlternatingSum(int[] nums) {
        int n = nums.Length;
        int[] abs = new int[n];
        for (int i = 0; i < n; i++) {
            abs[i] = Math.Abs(nums[i]);
        }
        Array.Sort(abs);
        int minusCount = n / 2; // positions with a minus sign
        long score = 0;
        for (int i = 0; i < n; i++) {
            long square = (long) abs[i] * abs[i];
            if (i < minusCount) {
                score -= square;
            } else {
                score += square;
            }
        }
        return score;
    }
}
