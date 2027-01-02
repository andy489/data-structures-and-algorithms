// https://leetcode.com/problems/count-magical-substring-pairs-ii/

/**
 * @param {string} s
 * @return {number}
 */
var countMagicalPairs = function (s) {
    const n = s.length;
    const pos = new Array(26).fill(0);
    const order = new Array(26).fill(0);
    let size = 0;

    // moves letter c to the front of order[0..size) (inserting it if absent)
    const moveToFront = (c) => {
        let idx = 0;
        while (idx < size && order[idx] !== c) {
            idx++;
        }
        if (idx === size) {
            size++;
        }
        for (let t = idx; t > 0; t--) {
            order[t] = order[t - 1];
        }
        order[0] = c;
    };

    // rightCountByDistinct[p * 27 + d] = number of ends k >= p with distinct(s[p..k]) === d
    const rightCountByDistinct = new Int32Array((n + 1) * 27);

    // order = letters of the suffix s[p..], sorted by first occurrence ascending
    for (let p = n - 1; p >= 1; p--) {
        const c = s.charCodeAt(p) - 97;
        moveToFront(c);
        pos[c] = p;
        const base = p * 27;
        for (let d = 1; d <= size; d++) {
            const next = d < size ? pos[order[d]] : n;
            rightCountByDistinct[base + d] = next - pos[order[d - 1]];
        }
    }

    let result = 0;
    size = 0;
    // order = letters of the prefix s[0..j], sorted by last occurrence descending
    for (let j = 0; j < n - 1; j++) {
        const c = s.charCodeAt(j) - 97;
        moveToFront(c);
        pos[c] = j;
        const base = (j + 1) * 27;
        for (let d = 1; d <= size; d++) {
            const next = d < size ? pos[order[d]] : -1;
            result += (pos[order[d - 1]] - next) * rightCountByDistinct[base + d];
        }
    }
    return result;
};
