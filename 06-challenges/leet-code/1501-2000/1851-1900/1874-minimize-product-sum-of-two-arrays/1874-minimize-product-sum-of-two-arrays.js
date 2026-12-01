// https://leetcode.com/problems/minimize-product-sum-of-two-arrays/

var minProductSum = function(nums1, nums2) {
    nums1.sort((a, b) => a - b);
    nums2.sort((a, b) => a - b);
    const n = nums1.length;
    let productSum = 0;
    for (let i = 0; i < n; i++) {
        productSum += nums1[i] * nums2[n - 1 - i];
    }
    return productSum;
};
