// https://leetcode.com/problems/sum-of-perfect-square-ancestors/

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} nums
 * @return {number}
 */
var sumOfAncestors = function(n, edges, nums) {
    let maxVal = 1;
    for (const x of nums) {
        maxVal = Math.max(maxVal, x);
    }
    // squareFree[x] = x with all square factors divided out
    const squareFree = new Array(maxVal + 1);
    for (let x = 0; x <= maxVal; x++) {
        squareFree[x] = x;
    }
    for (let j = 2; j * j <= maxVal; j++) {
        const sq = j * j;
        for (let m = sq; m <= maxVal; m += sq) {
            while (squareFree[m] % sq === 0) {
                squareFree[m] /= sq;
            }
        }
    }

    const head = new Array(n).fill(-1);
    const nxt = new Array(2 * (n - 1));
    const to = new Array(2 * (n - 1));
    let edgeCnt = 0;
    for (const [a, b] of edges) {
        to[edgeCnt] = b;
        nxt[edgeCnt] = head[a];
        head[a] = edgeCnt++;
        to[edgeCnt] = a;
        nxt[edgeCnt] = head[b];
        head[b] = edgeCnt++;
    }

    const cnt = new Array(maxVal + 1).fill(0); // ancestors-or-self on the current path, by square-free part
    const parent = new Array(n).fill(-1);
    const stack = new Array(n);
    let top = 0;
    let ans = 0; // at most ~n^2 / 2 = 5 * 10^9 < 2^53
    stack[top++] = 0;
    cnt[squareFree[nums[0]]]++;
    while (top > 0) {
        const u = stack[top - 1];
        const e = head[u];
        if (e === -1) {
            cnt[squareFree[nums[u]]]--;
            top--;
        } else {
            head[u] = nxt[e];
            const v = to[e];
            if (v !== parent[u]) {
                parent[v] = u;
                const s = squareFree[nums[v]];
                ans += cnt[s];
                cnt[s]++;
                stack[top++] = v;
            }
        }
    }
    return ans;
};
