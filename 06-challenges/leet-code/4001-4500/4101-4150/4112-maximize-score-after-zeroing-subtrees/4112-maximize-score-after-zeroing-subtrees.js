// https://leetcode.com/problems/maximize-score-after-zeroing-subtrees/

/**
 * @param {number[]} parent
 * @param {number[]} op
 * @param {number[]} score
 * @return {number}
 */
var maxScore = function(parent, op, score) {
    const n = parent.length;
    const childCount = new Array(n).fill(0);
    for (let i = 1; i < n; i++) {
        childCount[parent[i]]++;
    }

    const sumDp = new Array(n).fill(0);
    const minDp = new Array(n).fill(Infinity);
    const dp = new Array(n).fill(0);

    const queue = [];
    for (let i = 0; i < n; i++) {
        if (childCount[i] === 0) {
            queue.push(i);
        }
    }

    for (let head = 0; head < queue.length; head++) {
        const u = queue[head];
        if (minDp[u] === Infinity) {
            dp[u] = score[u]; // leaf
        } else if (op[u] === 1) {
            dp[u] = score[u] + sumDp[u] - minDp[u];
        } else {
            dp[u] = score[u] + sumDp[u] - Math.min(0, minDp[u]);
        }
        const p = parent[u];
        if (p >= 0) {
            sumDp[p] += dp[u];
            minDp[p] = Math.min(minDp[p], dp[u]);
            childCount[p]--;
            if (childCount[p] === 0) {
                queue.push(p);
            }
        }
    }
    return dp[0];
};
