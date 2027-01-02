// https://leetcode.com/problems/minimize-inversions-in-a-prefix-tree/

/**
 * @param {string[]} words
 * @param {number[]} target
 * @return {number}
 */
var minInversions = function (words, target) {
    const n = words.length;
    const pos = new Array(n).fill(0);
    for (let p = 0; p < n; p++) {
        pos[target[p]] = p;
    }

    let maxNodes = 1;
    for (const word of words) {
        maxNodes += word.length;
    }

    const nxt = new Int32Array(maxNodes * 10);
    const mark = new Int32Array(maxNodes).fill(-1);
    const childCount = new Int32Array(maxNodes);

    let nodes = 1;
    for (let i = 0; i < n; i++) {
        let node = 0;
        for (let t = 0; t < words[i].length; t++) {
            const c = words[i].charCodeAt(t) - 97;
            if (nxt[node * 10 + c] === 0) {
                nxt[node * 10 + c] = nodes++;
                childCount[node]++;
            }
            node = nxt[node * 10 + c];
        }
        mark[node] = pos[i];
    }

    const branchId = new Int32Array(nodes);
    let branches = 0;
    for (let node = 0; node < nodes; node++) {
        branchId[node] = childCount[node] >= 2 ? branches++ : -1;
    }

    const seen = new Int32Array(branches * 10);
    const cross = new Int32Array(branches * 100);
    let result = 0;

    for (let p = 0; p < n; p++) {
        const word = words[target[p]];
        let node = 0;
        for (let t = 0; t < word.length; t++) {
            const c = word.charCodeAt(t) - 97;
            if (mark[node] > p) {
                result++;
            }
            const b = branchId[node];
            if (b >= 0) {
                for (let y = 0; y < 10; y++) {
                    if (y !== c) {
                        cross[b * 100 + c * 10 + y] += seen[b * 10 + y];
                    }
                }
                seen[b * 10 + c]++;
            }
            node = nxt[node * 10 + c];
        }
    }

    const low = new Int32Array(1024);
    for (let mask = 1; mask < 1024; mask++) {
        low[mask] = 31 - Math.clz32(mask & -mask);
    }

    for (let node = 0; node < nodes; node++) {
        const b = branchId[node];
        if (b < 0) {
            continue;
        }

        const ids = [];
        for (let c = 0; c < 10; c++) {
            if (nxt[node * 10 + c] !== 0) {
                ids.push(c);
            }
        }

        const k = ids.length;
        const size = 1 << k;
        // costBefore[c][mask] = sum of cross[m][c] over m in mask (all of mask placed before c)
        const costBefore = [];
        for (let c = 0; c < k; c++) {
            const col = new Int32Array(size);
            for (let mask = 1; mask < size; mask++) {
                col[mask] = col[mask & (mask - 1)] + cross[b * 100 + ids[low[mask]] * 10 + ids[c]];
            }
            costBefore.push(col);
        }

        const dp = new Int32Array(size).fill(2147483647);
        dp[0] = 0;
        for (let mask = 0; mask < size - 1; mask++) {
            for (let c = 0; c < k; c++) {
                if (((mask >> c) & 1) === 0) {
                    const next = mask | (1 << c);
                    const cand = dp[mask] + costBefore[c][mask];
                    if (cand < dp[next]) {
                        dp[next] = cand;
                    }
                }
            }
        }
        result += dp[size - 1];
    }

    return result;
};
