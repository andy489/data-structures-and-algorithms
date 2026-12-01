// https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/

var earliestAndLatest = function(n, firstPlayer, secondPlayer) {
    const memo = new Map();

    function dfs(n, f, s) {
        if (f > s) { [f, s] = [s, f]; }
        if (f + s === n + 1) { return [1, 1]; }
        const key = `${n},${f},${s}`;
        if (memo.has(key)) { return memo.get(key); }
        const half = Math.floor((n + 1) / 2);
        const sf = f, ss = n + 1 - s;
        let lo = Infinity, hi = 0;
        for (let nf = 1; nf <= sf; nf++) {
            for (let ns = nf + 1; ns <= half; ns++) {
                const [subLo, subHi] = dfs(half, nf, ns);
                lo = Math.min(lo, subLo + 1);
                hi = Math.max(hi, subHi + 1);
            }
        }
        const res = [lo === Infinity ? 1 : lo, hi === 0 ? 1 : hi];
        memo.set(key, res);
        return res;
    }

    const f = Math.min(firstPlayer, secondPlayer);
    const s = Math.max(firstPlayer, secondPlayer);
    return dfs(n, f, s);
};
