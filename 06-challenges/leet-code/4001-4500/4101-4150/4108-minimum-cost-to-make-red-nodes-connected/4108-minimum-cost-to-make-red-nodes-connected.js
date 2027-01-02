// https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/

/**
 * @param {number} n
 * @param {string} colors
 * @param {number[][]} edges
 * @return {number}
 */
var minCost = function(n, colors, edges) {
    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) {
        adj[a].push(b);
        adj[b].push(a);
    }

    const order = [0];
    const parent = new Array(n).fill(-1);
    for (let i = 0; i < order.length; i++) {
        const u = order[i];
        for (const v of adj[u]) {
            if (v !== parent[u]) {
                parent[v] = u;
                order.push(v);
            }
        }
    }

    // costs reach ~n(n+1)/2 = 5e9, well below 2^53, so plain numbers are exact
    const size = new Array(n).fill(1);
    const sumMin = new Array(n).fill(0);
    const sumG = new Array(n).fill(0);
    const f = new Array(n).fill(0);
    const g = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        const u = order[i];
        const red = colors[u] === 'R';
        f[u] = (red ? 0 : size[u]) + sumMin[u];
        g[u] = (red ? size[u] : 0) + sumG[u];
        const p = parent[u];
        if (p >= 0) {
            size[p] += size[u];
            sumMin[p] += Math.min(f[u], g[u]);
            sumG[p] += g[u];
        }
    }

    let ans = g[0];
    for (let u = 0; u < n; u++) {
        ans = Math.min(ans, f[u] + g[0] - g[u]);
    }
    return ans;
};
