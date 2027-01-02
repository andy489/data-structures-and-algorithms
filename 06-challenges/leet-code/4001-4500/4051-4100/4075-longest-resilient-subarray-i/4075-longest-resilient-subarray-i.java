// https://leetcode.com/problems/longest-resilient-subarray-i/

// Solution: Extend From Every Start While Residues Match — O(n^2) time, O(1) space
class Solution {
    public int resilientSubarray(int[] nums, int k) {
        int n = nums.length;
        int best = 0;

        for (int i = 0; i < n; i++) {
            int r = nums[i] % k;
            long total = 0;
            for (int j = i; j < n && nums[j] % k == r; j++) {
                total += nums[j];
                if (total % k == r) {
                    best = Math.max(best, j - i + 1);
                }
            }
        }

        return best;
    }
}
