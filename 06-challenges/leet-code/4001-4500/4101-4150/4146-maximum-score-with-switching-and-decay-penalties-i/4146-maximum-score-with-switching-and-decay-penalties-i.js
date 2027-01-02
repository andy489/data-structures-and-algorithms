// https://leetcode.com/problems/maximum-score-with-switching-and-decay-penalties-i/

/**
 * @param {number[][]} events
 * @param {number[][]} transitionCost
 * @param {number[]} decay
 * @return {number}
 */
var maxScore = function(events, transitionCost, decay) {
    const n = events.length;
    const NEG = -Infinity;
    // dp[s][k] = best score so far, currently in state s, having stayed in s for exactly k steps (k >= 1)
    let dp = [];
    for (let s = 0; s < 3; s++) {
        dp.push(new Array(n + 2).fill(NEG));
        dp[s][1] = events[0][s];
    }
    for (let i = 1; i < n; i++) {
        const bestEndingIn = [NEG, NEG, NEG]; // best over all run lengths
        for (let s = 0; s < 3; s++) {
            for (let k = 1; k <= i; k++) {
                bestEndingIn[s] = Math.max(bestEndingIn[s], dp[s][k]);
            }
        }
        const next = [];
        for (let s = 0; s < 3; s++) {
            next.push(new Array(n + 2).fill(NEG));
        }
        for (let s = 0; s < 3; s++) {
            // stay: run length k -> k + 1, pay decay[s] * k
            for (let k = 1; k <= i; k++) {
                if (dp[s][k] > NEG) {
                    next[s][k + 1] = dp[s][k] - decay[s] * k + events[i][s];
                }
            }
            // switch from another state p: run length resets to 1
            for (let p = 0; p < 3; p++) {
                if (p !== s && bestEndingIn[p] > NEG) {
                    next[s][1] = Math.max(next[s][1], bestEndingIn[p] - transitionCost[p][s] + events[i][s]);
                }
            }
        }
        dp = next;
    }
    let ans = NEG;
    for (let s = 0; s < 3; s++) {
        for (let k = 1; k <= n; k++) {
            ans = Math.max(ans, dp[s][k]);
        }
    }
    return ans;
};
