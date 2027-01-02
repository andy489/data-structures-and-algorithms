// https://leetcode.com/problems/smallest-balanced-split-queries/

/**
 * @param {string} s
 * @param {string[]} queries
 * @return {number[]}
 */
var balancedSplits = function(s, queries) {
    const n = s.length;
    const first = new Array(26).fill(-1);
    const last = new Array(26).fill(-1);
    for (let i = 0; i < n; i++) {
        const x = s.charCodeAt(i) - 97;
        if (first[x] === -1) {
            first[x] = i;
        }
        last[x] = i;
    }

    const ans = [];
    for (const query of queries) {
        const lo = query.charCodeAt(0) - 97;
        const hi = query.charCodeAt(1) - 97;
        const events = [];
        for (let x = lo; x <= hi; x++) {
            if (first[x] !== -1) {
                events.push(first[x]);
                events.push(last[x]);
            }
        }
        const m = events.length / 2;
        if (m === 0) {
            ans.push(0);
            continue;
        }
        events.sort((a, b) => a - b);
        const p = events[m - 1];
        if (p > n - 2 || events[m] === p) {
            ans.push(-1);
        } else {
            ans.push(p);
        }
    }
    return ans;
};
