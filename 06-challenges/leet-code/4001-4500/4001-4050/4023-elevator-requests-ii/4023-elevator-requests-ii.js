// https://leetcode.com/problems/elevator-requests-ii/

/**
 * @param {number} n
 * @param {number} start
 * @param {number[]} requests
 * @return {number}
 */
var elevatorRequests = function(n, start, requests) {
    const m = requests.length;
    const pos = Array.from(new Set([...requests, start])).sort((x, y) => x - y);
    const extra = requests.includes(start) ? 0 : 1;
    const points = pos.length;
    const s = pos.indexOf(start); // index of start among the sorted points

    let atLeft = new Array(points).fill(Infinity);
    let atRight = new Array(points).fill(Infinity);
    atLeft[s] = 0;
    atRight[s] = 0;
    for (let len = 1; len < points; len++) {
        const nextLeft = new Array(points).fill(Infinity);
        const nextRight = new Array(points).fill(Infinity);
        const rem = m - (len - extra); // unfulfilled requests while covering [l, r]
        for (let l = 0; l + len <= points; l++) {
            const r = l + len - 1;
            const a = atLeft[l];
            const b = atRight[l];
            if (l > 0) {
                nextLeft[l - 1] = Math.min(nextLeft[l - 1],
                    a + (pos[l] - pos[l - 1]) * rem,
                    b + (pos[r] - pos[l - 1]) * rem);
            }
            if (r < points - 1) {
                nextRight[l] = Math.min(nextRight[l],
                    b + (pos[r + 1] - pos[r]) * rem,
                    a + (pos[r + 1] - pos[l]) * rem);
            }
        }
        atLeft = nextLeft;
        atRight = nextRight;
    }
    return Math.min(atLeft[0], atRight[0]);
};
