// https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/

// Solution: Minimum Even-Length Subarray Sum of Signed Values — O(n) time, O(1) space
class Solution {
    public long maxValue(int[] nums) {
        int n = nums.length;

        // bestPrefix[p] = max prefix sum P[i] seen so far with i % 2 == p
        long[] bestPrefix = new long[]{Long.MIN_VALUE, Long.MIN_VALUE};
        long beforePrev = 0; // P[j - 2]
        long prev = 0;       // P[j - 1]
        long minEven = 0;

        for (int j = 1; j <= n; j++) {
            long signed = (j % 2 == 1) ? nums[j - 1] : -(long) nums[j - 1];
            long cur = prev + signed;

            if (j >= 2) {
                bestPrefix[j % 2] = Math.max(bestPrefix[j % 2], beforePrev);
                minEven = Math.min(minEven, cur - bestPrefix[j % 2]);
            }

            beforePrev = prev;
            prev = cur;
        }

        // prev now holds the original pulse value P[n]
        return prev - 2 * minEven;
    }
}
