// https://leetcode.com/problems/minimum-operations-to-transform-array/

// Solution: Pointwise Cost + Cheapest Copy — O(n) time, O(1) space
class Solution {
    public long minOperations(int[] nums1, int[] nums2) {
        int n = nums1.length;
        int target = nums2[n];
        long total = 1; // the single append operation
        int extra = Integer.MAX_VALUE; // cheapest extra cost to make the copy reach target
        for (int i = 0; i < n; i++) {
            int a = nums1[i];
            int b = nums2[i];
            total += Math.abs(a - b);
            int lo = Math.min(a, b);
            int hi = Math.max(a, b);
            int dist = 0;
            if (target < lo) {
                dist = lo - target;
            } else if (target > hi) {
                dist = target - hi;
            }
            extra = Math.min(extra, dist);
        }
        return total + extra;
    }
}
