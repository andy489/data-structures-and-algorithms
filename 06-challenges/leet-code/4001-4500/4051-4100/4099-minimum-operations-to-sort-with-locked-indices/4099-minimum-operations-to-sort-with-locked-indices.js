// https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/

/**
 * @param {number[]} nums
 * @param {number[]} locked
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, locked, k) {
    const n = nums.length;

    let unlocks = 0;
    let prefixMax = 0;
    for (let i = 0; i < n; i++) {
        // a locked index may stay locked only if it is a fixed point that splits the array
        if (locked[i] === 1 && !(nums[i] === i + 1 && prefixMax === i)) {
            unlocks++;
        }
        prefixMax = Math.max(prefixMax, nums[i]);
    }
    if (unlocks > k) {
        return -1;
    }

    const tree = new Int32Array(n + 1);
    let inversions = 0;
    for (let i = 0; i < n; i++) {
        let seenNotGreater = 0;
        for (let x = nums[i]; x > 0; x -= x & -x) {
            seenNotGreater += tree[x];
        }
        inversions += i - seenNotGreater;
        for (let x = nums[i]; x <= n; x += x & -x) {
            tree[x]++;
        }
    }

    return unlocks + inversions;
};
