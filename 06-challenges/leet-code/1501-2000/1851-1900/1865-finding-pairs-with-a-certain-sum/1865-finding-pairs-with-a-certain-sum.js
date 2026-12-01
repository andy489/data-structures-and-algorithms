// https://leetcode.com/problems/finding-pairs-with-a-certain-sum/

var FindSumPairs = function(nums1, nums2) {
    this.nums1 = nums1;
    this.nums2 = nums2;
    this.freq = new Map();
    for (const v of nums2) {
        this.freq.set(v, (this.freq.get(v) || 0) + 1);
    }
};

FindSumPairs.prototype.add = function(index, val) {
    const oldVal = this.nums2[index];
    this.freq.set(oldVal, this.freq.get(oldVal) - 1);
    if (this.freq.get(oldVal) === 0) {
        this.freq.delete(oldVal);
    }
    this.nums2[index] += val;
    this.freq.set(this.nums2[index], (this.freq.get(this.nums2[index]) || 0) + 1);
};

FindSumPairs.prototype.count = function(tot) {
    let pairs = 0;
    for (const v of this.nums1) {
        pairs += this.freq.get(tot - v) || 0;
    }
    return pairs;
};
