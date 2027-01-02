// https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/

// Solution: Delayed Frequency Counting by Digit Sum — O(n log V) time, O(1) space
class Solution {
    public long countPairs(int[] nums, int d) {
        int n = nums.length;
        long[] countBySum = new long[82]; // digit sum of a value <= 10^9 is at most 81
        long ans = 0;
        for (int j = 0; j < n; j++) {
            if (j >= d) {
                countBySum[digitSum(nums[j - d])]++;
            }
            ans += countBySum[digitSum(nums[j])];
        }
        return ans;
    }

    private int digitSum(int x) {
        int sum = 0;
        while (x > 0) {
            sum += x % 10;
            x /= 10;
        }
        return sum;
    }
}
