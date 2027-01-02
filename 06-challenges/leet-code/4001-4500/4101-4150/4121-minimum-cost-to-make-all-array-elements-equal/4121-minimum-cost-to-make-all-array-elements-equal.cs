// https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/

// Solution: Best Maximal Run of Equal Values — O(n) time, O(1) space
public class Solution {
    public long MinCost(int[] nums) {
        int n = nums.Length;
        long best = long.MaxValue;
        int l = 0;
        while (l < n) {
            int r = l;
            while (r + 1 < n && nums[r + 1] == nums[l]) {
                r++;
            }
            // run [l..r] needs a pivot index in [1, n - 2]
            if (Math.Max(l, 1) <= Math.Min(r, n - 2)) {
                long v = nums[l];
                long left = l == 0 ? 0 : l * v;
                long right = r == n - 1 ? 0 : (n - 1 - r) * v;
                best = Math.Min(best, left + right);
            }
            l = r + 1;
        }
        return best;
    }
}
