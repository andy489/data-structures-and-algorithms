// https://leetcode.com/problems/count-valid-suffix-sorts-i/

/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
var countSuffix = function(nums, target) {
    const n = nums.length;

    const balanceByValue = new Int32Array(100001);
    for (let i = 0; i < n; i++) {
        balanceByValue[nums[i]]++;
        balanceByValue[target[i]]--;
    }
    for (let v = 0; v <= 100000; v++) {
        if (balanceByValue[v] !== 0) {
            return 0;
        }
    }

    let p = 0; // length of the longest common prefix
    while (p < n && nums[p] === target[p]) {
        p++;
    }

    let q = n - 1; // start of the maximal non-increasing tail of target
    while (q > 0 && target[q - 1] >= target[q]) {
        q--;
    }

    return Math.max(0, Math.min(p, n - 1) - q + 1);
};
