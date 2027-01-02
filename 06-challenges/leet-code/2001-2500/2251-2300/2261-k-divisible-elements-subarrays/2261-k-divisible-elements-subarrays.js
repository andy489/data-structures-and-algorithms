// https://leetcode.com/problems/k-divisible-elements-subarrays/

// Solution: Trie of All Valid Subarrays — O(n^2) time, O(n^2) space
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} p
 * @return {number}
 */
var countDistinct = function(nums, k, p) {
    const n = nums.length;
    const root = new Map();
    let distinct = 0;
    for (let i = 0; i < n; i++) {
        let cur = root;
        let divisible = 0;
        for (let j = i; j < n; j++) {
            if (nums[j] % p === 0) {
                divisible++;
            }
            if (divisible > k) {
                break;
            }
            if (!cur.has(nums[j])) {
                cur.set(nums[j], new Map());
                distinct++;
            }
            cur = cur.get(nums[j]);
        }
    }
    return distinct;
};
