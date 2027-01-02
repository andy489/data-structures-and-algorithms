// https://leetcode.com/problems/weighted-sum-of-a-tree/

// Solution: Iterative BFS by Levels — O(n) time, O(n) space
/**
 * @param {number[]} parent
 * @param {number[]} nums
 * @return {number}
 */
var weightedSum = function(parent, nums) {
    const n = parent.length;
    const head = new Int32Array(n).fill(-1);
    const next = new Int32Array(n);
    for (let i = 1; i < n; i++) {
        next[i] = head[parent[i]];
        head[parent[i]] = i;
    }
    const levelSum = new Array(n + 1).fill(0); // levelSum[d] = sum of nums at depth d
    const queue = new Int32Array(n);
    let front = 0;
    let back = 0;
    queue[back++] = 0;
    let height = 0;
    while (front < back) {
        height++;
        const levelEnd = back;
        while (front < levelEnd) {
            const node = queue[front++];
            levelSum[height] += nums[node];
            for (let child = head[node]; child !== -1; child = next[child]) {
                queue[back++] = child;
            }
        }
    }
    // the answer is at most ~5e15 < 2^53, so Number stays exact
    let total = 0;
    for (let d = 1; d <= height; d++) {
        total += levelSum[d] * (height - d + 1);
    }
    return total;
};
