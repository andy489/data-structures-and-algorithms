// https://leetcode.com/problems/remove-elements-by-type-and-color/

/**
 * @param {number[]} types
 * @param {number[]} colors
 * @param {number[]} groupSize
 * @return {boolean}
 */
var canRemoveAll = function(types, colors, groupSize) {
    const n = types.length;
    const runType = new Array(n);
    const runColor = new Array(n);
    const runCount = new Array(n);
    let top = 0; // number of runs currently on the stack
    for (let i = 0; i < n; i++) {
        const t = types[i];
        const c = colors[i];
        if (top > 0 && runType[top - 1] === t && runColor[top - 1] === c) {
            runCount[top - 1]++;
        } else {
            runType[top] = t;
            runColor[top] = c;
            runCount[top] = 1;
            top++;
        }
        if (runCount[top - 1] === groupSize[t]) {
            top--; // the run is removable: remove it, neighbours become adjacent
        }
    }
    return top === 0;
};
