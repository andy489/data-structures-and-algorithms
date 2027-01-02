// https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/

/**
 * @param {number[][]} edges
 * @param {number[]} values
 * @return {number}
 */
var minActivationCost = function (edges, values) {
    const n = values.length;

    const adj = Array.from({ length: n }, () => []);
    for (const [u, v, c] of edges) {
        adj[u].push([v, c]);
        adj[v].push([u, c]);
    }

    // BFS order from the root 0
    const order = [0];
    const parent = new Array(n).fill(-1);
    const parentCost = new Array(n).fill(0);
    for (let qi = 0; qi < order.length; qi++) {
        const x = order[qi];
        for (const [y, c] of adj[x]) {
            if (y !== parent[x]) {
                parent[y] = x;
                parentCost[y] = c;
                order.push(y);
            }
        }
    }

    const popcountParity = (v) => {
        let p = 0;
        while (v > 0) {
            p ^= v & 1;
            v = Math.floor(v / 2);
        }
        return p;
    };

    // down[x][p]: min cost from x to a descendant (or x itself) whose path x..descendant has parity p
    const bit = values.map(popcountParity);
    const down = Array.from({ length: n }, () => [Infinity, Infinity]);
    for (let x = 0; x < n; x++) {
        down[x][bit[x]] = 0;
    }

    let answer = Infinity;
    for (let qi = n - 1; qi > 0; qi--) {
        const c = order[qi];
        const x = parent[c];
        const cand = [down[c][0] + parentCost[c], down[c][1] + parentCost[c]];
        // joining two branches at x is balanced iff both branch parities are equal
        for (let q = 0; q < 2; q++) {
            answer = Math.min(answer, cand[q] + down[x][q]);
        }
        for (let q = 0; q < 2; q++) {
            const p = bit[x] ^ q;
            down[x][p] = Math.min(down[x][p], cand[q]);
        }
    }

    return answer === Infinity ? -1 : answer;
};
