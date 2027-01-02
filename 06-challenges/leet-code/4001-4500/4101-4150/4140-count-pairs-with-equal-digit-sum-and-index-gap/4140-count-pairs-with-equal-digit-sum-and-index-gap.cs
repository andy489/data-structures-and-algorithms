// https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/

// Solution: Delayed Frequency Counting by Digit Sum — O(n log V) time, O(1) space
public class Solution {
    public long CountPairs(int[] nums, int d) {
        int n = nums.Length;
        long[] countBySum = new long[82]; // digit sum of a value <= 10^9 is at most 81
        long ans = 0;
        for (int j = 0; j < n; j++) {
            if (j >= d) {
                countBySum[DigitSum(nums[j - d])]++;
            }
            ans += countBySum[DigitSum(nums[j])];
        }
        return ans;
    }

    private int DigitSum(int x) {
        int sum = 0;
        while (x > 0) {
            sum += x % 10;
            x /= 10;
        }
        return sum;
    }
}
