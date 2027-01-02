// https://leetcode.com/problems/minimum-distance-between-three-equal-elements-i/

// Solution: Brute Force over Triples — O(n^3) time, O(1) space
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDistance = function(nums) {
    const n = nums.length;
    let best = Infinity;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            if (nums[j] !== nums[i]) {
                continue;
            }
            for (let k = j + 1; k < n; k++) {
                if (nums[k] === nums[i]) {
                    // for i < j < k the distance is 2 * (k - i)
                    best = Math.min(best, 2 * (k - i));
                }
            }
        }
    }
    return best === Infinity ? -1 : best;
};

// Solution 2: Consecutive Occurrences per Value — O(n) time, O(n) space
var minimumDistance2 = function(nums) {
    const positionsByValue = new Map();
    let best = Infinity;
    for (let i = 0; i < nums.length; i++) {
        if (!positionsByValue.has(nums[i])) {
            positionsByValue.set(nums[i], []);
        }
        const positions = positionsByValue.get(nums[i]);
        positions.push(i);
        if (positions.length >= 3) {
            // best triple ending at i uses the two previous occurrences
            best = Math.min(best, 2 * (i - positions[positions.length - 3]));
        }
    }
    return best === Infinity ? -1 : best;
};
