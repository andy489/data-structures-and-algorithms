// https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/

// Solution: Two Pointers — O(n + m) time, O(1) space
class Solution {
    public int maxDistance(int[] nums1, int[] nums2) {
        int ans = 0;
        int i = 0, j = 0;
        while (i < nums1.length && j < nums2.length) {
            if (nums1[i] <= nums2[j]) {
                ans = Math.max(ans, j - i);
                j++;
            } else {
                i++;
            }
        }
        return ans;
    }
}

// Solution2: Binary Search — O(n log m) time, O(1) space
class Solution2 {
    public int maxDistance(int[] nums1, int[] nums2) {
        int ans = 0;
        for (int i = 0; i < nums1.length; i++) {
            int lo = i, hi = nums2.length - 1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (nums2[mid] >= nums1[i]) {
                    ans = Math.max(ans, mid - i);
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
        }
        return ans;
    }
}
