// https://leetcode.com/problems/maximum-partition-factor/

/**
 * @param {number[][]} points
 * @return {number}
 */
var maxPartitionFactor = function(points) {
    const n = points.length;
    if (n === 2) {
        return 0;
    }

    // true if the graph of pairs with distance < d is bipartite
    const canSplit = function(d) {
        const color = new Array(n).fill(0); // 0 = unvisited, 1 / 2 = the two groups
        const queue = new Array(n);
        for (let s = 0; s < n; s++) {
            if (color[s] !== 0) {
                continue;
            }
            let head = 0;
            let tail = 0;
            color[s] = 1;
            queue[tail++] = s;
            while (head < tail) {
                const u = queue[head++];
                for (let v = 0; v < n; v++) {
                    if (v === u) {
                        continue;
                    }
                    const dist = Math.abs(points[u][0] - points[v][0]) + Math.abs(points[u][1] - points[v][1]);
                    if (dist < d) {
                        if (color[v] === 0) {
                            color[v] = 3 - color[u];
                            queue[tail++] = v;
                        } else if (color[v] === color[u]) {
                            return false;
                        }
                    }
                }
            }
        }
        return true;
    };

    let lo = 0; // always feasible
    let hi = 400000001; // never feasible for n >= 3 (complete graph has a triangle)
    while (hi - lo > 1) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (canSplit(mid)) {
            lo = mid;
        } else {
            hi = mid;
        }
    }
    return lo;
};
