// https://leetcode.com/problems/jump-game-vii/

var canReach = function(s, minJump, maxJump) {
    const n = s.length;
    const reachable = new Array(n).fill(false);
    reachable[0] = true;
    const prefix = new Array(n + 1).fill(0);
    prefix[1] = 1;

    for (let j = 1; j < n; j++) {
        if (s[j] === '0') {
            const lo = j - maxJump;
            const hi = j - minJump;
            if (hi >= 0) {
                const rangeSum = prefix[Math.min(hi, n - 1) + 1] - prefix[Math.max(lo, 0)];
                if (rangeSum > 0) {
                    reachable[j] = true;
                }
            }
        }
        prefix[j + 1] = prefix[j] + (reachable[j] ? 1 : 0);
    }

    return reachable[n - 1];
};
