// https://leetcode.com/problems/count-pairs-in-two-arrays/

// Solution: Sort + Two Pointers — O(n log n) time, O(n) space
class Solution {
    public long countPairs(int[] nums1, int[] nums2) {
        int n = nums1.length;
        int[] diff = new int[n];
        for (int k = 0; k < n; k++) {
            diff[k] = nums1[k] - nums2[k];
        }
        Arrays.sort(diff);
        long count = 0;
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            if (diff[lo] + diff[hi] > 0) {
                count += hi - lo;
                hi--;
            } else {
                lo++;
            }
        }
        return count;
    }
}
