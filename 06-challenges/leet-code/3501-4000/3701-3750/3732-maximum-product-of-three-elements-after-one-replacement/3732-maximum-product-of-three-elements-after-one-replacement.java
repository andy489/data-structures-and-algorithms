// https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/

// Solution: Two Largest Absolute Values — O(n) time, O(1) space
class Solution {
    public long maxProduct(int[] nums) {
        long first = 0;
        long second = 0;

        for (int x : nums) {
            long a = Math.abs((long) x);
            if (a > first) {
                second = first;
                first = a;
            } else if (a > second) {
                second = a;
            }
        }

        return 100000L * first * second;
    }
}
