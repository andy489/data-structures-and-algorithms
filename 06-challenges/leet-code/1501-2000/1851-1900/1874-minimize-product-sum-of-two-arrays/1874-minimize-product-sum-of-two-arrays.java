// https://leetcode.com/problems/minimize-product-sum-of-two-arrays/

// Solution: Greedy Sort — O(n log n) time, O(1) space
class Solution {
    public int minProductSum(int[] nums1, int[] nums2) {
        Arrays.sort(nums1);
        Arrays.sort(nums2);
        int n = nums1.length;
        int productSum = 0;
        for (int i = 0; i < n; i++) {
            productSum += nums1[i] * nums2[n - 1 - i];
        }
        return productSum;
    }
}
