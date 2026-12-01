// https://leetcode.com/problems/merge-triplets-to-form-target-triplet/

// Solution: Greedy — O(n) time, O(1) space
var mergeTriplets = function(triplets, target) {
    let a = 0, b = 0, c = 0;

    for (const t of triplets) {
        if (t[0] <= target[0] && t[1] <= target[1] && t[2] <= target[2]) {
            a = Math.max(a, t[0]);
            b = Math.max(b, t[1]);
            c = Math.max(c, t[2]);
        }
    }

    return a === target[0] && b === target[1] && c === target[2];
};
