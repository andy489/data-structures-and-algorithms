// https://leetcode.com/problems/minimum-interval-selection-to-cover-target-intervals/

/**
 * @param {number[][]} availableIntervals
 * @param {number[][]} targetIntervals
 * @return {number}
 */
var minSelection = function (availableIntervals, targetIntervals) {
    const maxCoord = 100000;

    // reach[x] = farthest right end among available intervals with start <= x
    const reach = new Int32Array(maxCoord + 2);
    for (const [s, e] of availableIntervals) {
        reach[s] = Math.max(reach[s], e);
    }
    for (let x = 1; x <= maxCoord + 1; x++) {
        reach[x] = Math.max(reach[x], reach[x - 1]);
    }

    // merge targets into disjoint closed components (touching at a point merges)
    const targets = targetIntervals.map((t) => [t[0], t[1]]).sort((p, q) => p[0] - q[0]);
    const components = [];
    for (const [s, e] of targets) {
        if (components.length > 0 && s <= components[components.length - 1][1]) {
            const last = components[components.length - 1];
            last[1] = Math.max(last[1], e);
        } else {
            components.push([s, e]);
        }
    }

    let count = 0;
    let covered = 0; // every required point <= covered is already covered
    for (const [a, b] of components) {
        if (b <= covered) {
            continue;
        }
        while (covered < b) {
            let next;
            if (covered >= a) {
                // points just right of covered must be covered: need an end strictly beyond it
                next = reach[covered];
                if (next <= covered) {
                    return -1;
                }
            } else {
                // the point a itself must be covered: need an interval with start <= a <= end
                next = reach[a];
                if (next < a) {
                    return -1;
                }
            }
            covered = next;
            count++;
        }
    }
    return count;
};
