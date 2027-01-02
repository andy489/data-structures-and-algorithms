// https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/

// Solution: Best Maximal Run of Equal Values — O(n) time, O(1) space
class Solution {
    public long minCost(int[] nums) {
        int n = nums.length;
        long best = Long.MAX_VALUE;
        int l = 0;
        while (l < n) {
            int r = l;
            while (r + 1 < n && nums[r + 1] == nums[l]) {
                r++;
            }
            // run [l..r] needs a pivot index in [1, n - 2]
            if (Math.max(l, 1) <= Math.min(r, n - 2)) {
                long v = nums[l];
                long left = l == 0 ? 0 : l * v;
                long right = r == n - 1 ? 0 : (n - 1 - r) * v;
                best = Math.min(best, left + right);
            }
            l = r + 1;
        }
        return best;
    }
}
