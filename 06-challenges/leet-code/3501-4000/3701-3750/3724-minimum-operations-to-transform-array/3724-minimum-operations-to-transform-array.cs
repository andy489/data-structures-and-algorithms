// https://leetcode.com/problems/minimum-operations-to-transform-array/

// Solution: Pointwise Cost + Cheapest Copy — O(n) time, O(1) space
public class Solution {
    public long MinOperations(int[] nums1, int[] nums2) {
        int n = nums1.Length;
        int target = nums2[n];
        long total = 1; // the single append operation
        int extra = int.MaxValue; // cheapest extra cost to make the copy reach target
        for (int i = 0; i < n; i++) {
            int a = nums1[i];
            int b = nums2[i];
            total += Math.Abs(a - b);
            int lo = Math.Min(a, b);
            int hi = Math.Max(a, b);
            int dist = 0;
            if (target < lo) {
                dist = lo - target;
            } else if (target > hi) {
                dist = target - hi;
            }
            extra = Math.Min(extra, dist);
        }
        return total + extra;
    }
}
