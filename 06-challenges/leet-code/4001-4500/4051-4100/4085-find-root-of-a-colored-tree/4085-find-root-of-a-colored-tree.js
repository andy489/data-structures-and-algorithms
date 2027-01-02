// https://leetcode.com/problems/find-root-of-a-colored-tree/

/**
 * @param {number[][]} edges
 * @param {string} colors
 * @return {number}
 */
var findColoredRoot = function (edges, colors) {
    const n = colors.length;
    const rank = {R: 0, B: 1, W: 2};
    const degree = new Array(n).fill(0);
    const inDegree = new Array(n).fill(0);

    for (const [u, v] of edges) {
        degree[u]++;
        degree[v]++;
        const cu = rank[colors[u]];
        const cv = rank[colors[v]];
        if ((cu + 1) % 3 === cv) {
            inDegree[v]++;
        } else if ((cv + 1) % 3 === cu) {
            inDegree[u]++;
        } else {
            return -1;
        }
    }

    let root = -1;
    for (let i = 0; i < n; i++) {
        if (inDegree[i] === 0) {
            if (root !== -1) {
                return -1;
            }
            root = i;
        } else if (inDegree[i] > 1) {
            return -1;
        }
    }

    if (root === -1 || degree[root] > 2) {
        return -1;
    }
    return root;
};
