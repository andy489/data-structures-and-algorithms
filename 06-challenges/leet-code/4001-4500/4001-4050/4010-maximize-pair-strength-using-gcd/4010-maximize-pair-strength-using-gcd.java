// https://leetcode.com/problems/maximize-pair-strength-using-gcd/

// Solution: Brute Force over All Pairs — O(n^2 log A) time, O(1) space
class Solution {
    public long maxPairStrength(int[] nums) {
        int n = nums.length;
        long best = 0;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int g = gcd(nums[i], nums[j]);
                long strength = (long) (nums[i] / g) * (nums[j] / g);
                if (strength > best) {
                    best = strength;
                }
            }
        }
        return best;
    }

    private int gcd(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
}
