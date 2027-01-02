// https://leetcode.com/problems/longest-resilient-subarray-ii/

// Solution: Equal-Residue Runs and a Divisibility Step — O(n log k) time, O(1) space
class Solution {
    public int resilientSubarray(int[] nums, int k) {
        int n = nums.length;
        int best = 0;

        int i = 0;
        while (i < n) {
            int r = nums[i] % k;
            int j = i;
            while (j < n && nums[j] % k == r) {
                j++;
            }

            int len = j - i;
            int g = k / gcd(r, k);
            best = Math.max(best, 1 + ((len - 1) / g) * g);
            i = j;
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
