// https://leetcode.com/problems/count-shadow-pairs-ii/

/**
 * @param {number[]} nums
 * @return {number}
 */
var shadowPairs = function (nums) {
    const n = nums.length;
    const distinct = [...new Set(nums)].sort((a, b) => a - b);
    const rankByValue = new Map();
    distinct.forEach((v, idx) => rankByValue.set(v, idx));
    const rank = nums.map((v) => rankByValue.get(v));
    const m = distinct.length;
    const inf = m;

    const tree = new Int32Array(m + 2);
    const succ = new Int32Array(n);
    const pred = new Int32Array(n);
    const nxt = new Int32Array(n);
    const prv = new Int32Array(n);

    const add = (rankIdx, delta) => {
        for (let idx = rankIdx + 1; idx < tree.length; idx += idx & -idx) {
            tree[idx] += delta;
        }
    };

    // number of added ranks strictly smaller than bound
    const countBelow = (bound) => {
        let sum = 0;
        for (let idx = bound; idx > 0; idx -= idx & -idx) {
            sum += tree[idx];
        }
        return sum;
    };

    // number of elements in sorted that are < value
    const lowerBound = (sorted, value) => {
        let l = 0;
        let r = sorted.length;
        while (l < r) {
            const mid = (l + r) >>> 1;
            if (sorted[mid] < value) {
                l = mid + 1;
            } else {
                r = mid;
            }
        }
        return l;
    };

    const link = (order) => {
        for (let t = 0; t < order.length; t++) {
            nxt[order[t]] = t + 1 < order.length ? order[t + 1] : -1;
            prv[order[t]] = t > 0 ? order[t - 1] : -1;
        }
    };

    const unlink = (i) => {
        if (prv[i] !== -1) {
            nxt[prv[i]] = nxt[i];
        }
        if (nxt[i] !== -1) {
            prv[nxt[i]] = prv[i];
        }
    };

    const range = (from, to) => {
        const res = [];
        for (let i = from; i <= to; i++) {
            res.push(i);
        }
        return res;
    };

    const solve = (lo, hi) => {
        if (lo >= hi) {
            return 0;
        }
        const mid = (lo + hi) >>> 1;
        let result = solve(lo, mid) + solve(mid + 1, hi);

        // left half: succ[i] = smallest rank > rank[i] among (i, mid]
        const order = range(lo, mid).sort((a, b) => rank[a] - rank[b] || b - a);
        const leftRanks = order.map((t) => rank[t]);
        link(order);
        for (let i = lo; i <= mid; i++) {
            succ[i] = nxt[i] !== -1 ? rank[nxt[i]] : inf;
            unlink(i);
        }

        // right half: pred[j] = largest rank < rank[j] among [mid + 1, j)
        const rorder = range(mid + 1, hi).sort((a, b) => rank[a] - rank[b] || b - a);
        link(rorder);
        for (let j = hi; j > mid; j--) {
            pred[j] = prv[j] !== -1 ? rank[prv[j]] : -1;
            unlink(j);
        }

        // pairs with pred[j] <= rank[i] < rank[j] <= succ[i]
        // = #(pred[j] <= rank[i] < rank[j]) - #(rank[i] >= pred[j] and succ[i] < rank[j])
        for (let j = mid + 1; j <= hi; j++) {
            result += lowerBound(leftRanks, rank[j]) - lowerBound(leftRanks, pred[j]);
        }

        const bySucc = range(lo, mid).sort((a, b) => succ[a] - succ[b]);
        const byRank = range(mid + 1, hi).sort((a, b) => rank[a] - rank[b]);
        let ptr = 0;
        let added = 0;
        for (const j of byRank) {
            while (ptr < bySucc.length && succ[bySucc[ptr]] < rank[j]) {
                add(rank[bySucc[ptr]], 1);
                added++;
                ptr++;
            }
            const below = pred[j] > 0 ? countBelow(pred[j]) : 0;
            result -= added - below;
        }
        for (let t = 0; t < ptr; t++) {
            add(rank[bySucc[t]], -1);
        }

        return result;
    };

    return solve(0, n - 1);
};
