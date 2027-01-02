// https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/

// Solution: Greedy by Rearrangement Gain — O(n log n) time, O(n) space
class Solution {
    public long maximizeSum(int[] nums, int k) {
        int n = nums.length;
        long total = 0;
        int[] gains = new int[n];
        for (int i = 0; i < n; i++) {
            total += nums[i];
            gains[i] = largestRearrangement(nums[i]) - nums[i];
        }

        Arrays.sort(gains);
        for (int i = 0; i < k; i++) {
            total += gains[n - 1 - i];
        }
        return total;
    }

    // digits placed in non-increasing order give the largest number
    private int largestRearrangement(int x) {
        int[] countByDigit = new int[10];
        while (x > 0) {
            countByDigit[x % 10]++;
            x /= 10;
        }

        int res = 0;
        for (int digit = 9; digit >= 0; digit--) {
            for (int c = 0; c < countByDigit[digit]; c++) {
                res = res * 10 + digit;
            }
        }
        return res;
    }
}
