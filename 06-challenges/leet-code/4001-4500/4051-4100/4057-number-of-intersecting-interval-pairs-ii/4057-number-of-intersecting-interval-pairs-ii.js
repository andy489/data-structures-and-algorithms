// https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/

/**
 * @param {number[][]} intervals
 * @return {number}
 */
var countIntersectingIntervals = function (intervals) {
    const n = intervals.length;
    const ends = Int32Array.from(intervals, (interval) => interval[1]).sort();

    // number of elements in ends that are < value
    const lowerBound = (value) => {
        let l = 0;
        let r = n;
        while (l < r) {
            const mid = (l + r) >>> 1;
            if (ends[mid] < value) {
                l = mid + 1;
            } else {
                r = mid;
            }
        }
        return l;
    };

    // pairs (i, j) with end_i < start_j; each non-intersecting pair is counted exactly once
    let disjoint = 0;
    for (const interval of intervals) {
        disjoint += lowerBound(interval[0]);
    }

    return (n * (n - 1)) / 2 - disjoint;
};
