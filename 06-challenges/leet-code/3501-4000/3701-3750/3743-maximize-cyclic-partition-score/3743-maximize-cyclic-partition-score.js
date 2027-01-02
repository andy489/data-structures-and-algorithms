// https://leetcode.com/problems/maximize-cyclic-partition-score/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumScore = function(nums, k) {
    const n = nums.length;
    let maxPos = 0;
    for (let i = 1; i < n; i++) {
        if (nums[i] > nums[maxPos]) {
            maxPos = i;
        }
    }
    // some optimal partition has a cut right before or right after a global maximum
    const startAtMax = new Array(n);
    const startAfterMax = new Array(n);
    for (let i = 0; i < n; i++) {
        startAtMax[i] = nums[(maxPos + i) % n];
        startAfterMax[i] = nums[(maxPos + 1 + i) % n];
    }

    // best sum of ranges over partitions of a into at most k subarrays (fits in a double: < 1000 * 1e9)
    const linearScore = function(a) {
        const NEG = -Infinity;
        const pieces = Math.min(k, n);
        // for the j-th (current) piece: nothing picked yet, a "+" element picked, a "-" element picked, or both picked
        const started = new Array(pieces + 1).fill(NEG);
        const plus = new Array(pieces + 1).fill(NEG);
        const minus = new Array(pieces + 1).fill(NEG);
        const both = new Array(pieces + 1).fill(NEG);
        for (let i = 0; i < n; i++) {
            const x = a[i];
            for (let j = Math.min(pieces, i + 1); j >= 1; j--) {
                // piece j may start at element i after piece j - 1 is complete (descending j keeps both[j - 1] old)
                const base = j === 1 ? (i === 0 ? 0 : NEG) : both[j - 1];
                started[j] = Math.max(started[j], base);
                const bothNew = Math.max(both[j], plus[j] - x, minus[j] + x, started[j]);
                plus[j] = Math.max(plus[j], started[j] + x);
                minus[j] = Math.max(minus[j], started[j] - x);
                both[j] = bothNew;
            }
        }
        let ans = 0;
        for (let j = 1; j <= pieces; j++) {
            ans = Math.max(ans, both[j]);
        }
        return ans;
    };

    return Math.max(linearScore(startAtMax), linearScore(startAfterMax));
};
