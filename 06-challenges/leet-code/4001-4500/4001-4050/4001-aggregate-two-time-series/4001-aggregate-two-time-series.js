// https://leetcode.com/problems/aggregate-two-time-series/

/**
 * @param {number[][]} series1
 * @param {number[][]} series2
 * @return {number[][]}
 */
var aggregateTimeSeries = function (series1, series2) {
    const n = series1.length;
    const m = series2.length;

    const result = [];

    let i = 0;
    let j = 0;
    while (i < n || j < m) {
        const t1 = i < n ? series1[i][0] : Infinity;
        const t2 = j < m ? series2[j][0] : Infinity;
        const t = Math.min(t1, t2);

        // the first entry with timestamp >= t supplies the value at t (0 if exhausted)
        const v1 = i < n ? series1[i][1] : 0;
        const v2 = j < m ? series2[j][1] : 0;
        result.push([t, v1 + v2]);

        if (t1 === t) {
            i++;
        }
        if (t2 === t) {
            j++;
        }
    }

    return result;
};
