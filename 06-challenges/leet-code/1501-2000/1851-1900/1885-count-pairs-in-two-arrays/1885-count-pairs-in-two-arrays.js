// https://leetcode.com/problems/count-pairs-in-two-arrays/

var countPairs = function(nums1, nums2) {
    const diff = nums1.map((v, i) => v - nums2[i]).sort((a, b) => a - b);
    let count = 0;
    let lo = 0, hi = diff.length - 1;
    while (lo < hi) {
        if (diff[lo] + diff[hi] > 0) {
            count += hi - lo;
            hi--;
        } else {
            lo++;
        }
    }
    return count;
};
