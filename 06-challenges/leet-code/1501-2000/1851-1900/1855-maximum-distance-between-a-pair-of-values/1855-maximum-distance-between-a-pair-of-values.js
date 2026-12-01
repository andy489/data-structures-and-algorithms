// https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/

var maxDistance = function(nums1, nums2) {
    let ans = 0;
    let i = 0, j = 0;
    while (i < nums1.length && j < nums2.length) {
        if (nums1[i] <= nums2[j]) {
            ans = Math.max(ans, j - i);
            j++;
        } else {
            i++;
        }
    }
    return ans;
};
