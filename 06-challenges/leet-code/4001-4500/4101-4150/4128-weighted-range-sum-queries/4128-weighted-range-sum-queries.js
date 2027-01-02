// https://leetcode.com/problems/weighted-range-sum-queries/

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var rangeWeightedSum = function(nums, queries) {
    const n = nums.length;
    // all values stay below ~10^15 < 2^53, so plain numbers are exact
    const sumTree = new Array(n + 1).fill(0); // sum of nums[i]
    const weightedTree = new Array(n + 1).fill(0); // sum of i * nums[i]

    const add = (tree, i, delta) => {
        for (i++; i <= n; i += i & -i) {
            tree[i] += delta;
        }
    };

    // sum of positions 0..i
    const prefix = (tree, i) => {
        let total = 0;
        for (i++; i > 0; i -= i & -i) {
            total += tree[i];
        }
        return total;
    };

    const cur = nums.slice();
    for (let i = 0; i < n; i++) {
        add(sumTree, i, cur[i]);
        add(weightedTree, i, i * cur[i]);
    }

    const ans = [];
    for (const [t, a, b] of queries) {
        if (t === 1) {
            const delta = b - cur[a];
            cur[a] = b;
            add(sumTree, a, delta);
            add(weightedTree, a, delta * a);
        } else {
            const s = prefix(sumTree, b) - prefix(sumTree, a - 1);
            const w = prefix(weightedTree, b) - prefix(weightedTree, a - 1);
            ans.push(w - (a - 1) * s);
        }
    }
    return ans;
};
