// https://leetcode.com/problems/maximize-meeting-earnings-with-idle-gaps/

/**
 * @param {number[][]} meetings
 * @return {number}
 */
var maxEarnings = function (meetings) {
    const n = meetings.length;
    const byStart = Array.from({ length: n }, (_, i) => i).sort((a, b) => meetings[a][0] - meetings[b][0]);
    const byEnd = Array.from({ length: n }, (_, i) => i).sort((a, b) => meetings[a][1] - meetings[b][1]);

    // totals stay below ~1e14, exact in a double
    const earningsEndingAt = new Array(n).fill(0);
    let bestPrev = -Infinity; // max of (earnings of a finished chain - its end time)
    let p = 0;
    let best = 0;
    for (const i of byStart) {
        const [start, , revenue] = meetings[i];
        while (p < n && meetings[byEnd[p]][1] <= start) {
            const j = byEnd[p];
            bestPrev = Math.max(bestPrev, earningsEndingAt[j] - meetings[j][1]);
            p++;
        }

        let total = revenue;
        if (bestPrev + start > 0) {
            total += bestPrev + start;
        }
        earningsEndingAt[i] = total;
        best = Math.max(best, total);
    }

    return best;
};
