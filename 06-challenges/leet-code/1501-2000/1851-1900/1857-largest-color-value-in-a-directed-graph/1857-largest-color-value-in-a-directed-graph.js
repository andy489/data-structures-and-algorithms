// https://leetcode.com/problems/largest-color-value-in-a-directed-graph/

var largestPathValue = function(colors, edges) {
    const n = colors.length;
    const adj = Array.from({length: n}, () => []);
    const inDeg = new Array(n).fill(0);

    for (const [u, v] of edges) {
        adj[u].push(v);
        inDeg[v]++;
    }

    // colorCount[node][c] = max count of color c on any path ending at node
    const colorCount = Array.from({length: n}, () => new Array(26).fill(0));
    const queue = [];

    for (let i = 0; i < n; i++) {
        if (inDeg[i] === 0) {
            queue.push(i);
            colorCount[i][colors.charCodeAt(i) - 97] = 1;
        }
    }

    let head = 0;
    let processed = 0;
    let result = 0;

    while (head < queue.length) {
        const node = queue[head++];
        processed++;
        for (let c = 0; c < 26; c++) {
            if (colorCount[node][c] > result) result = colorCount[node][c];
        }
        for (const neighbor of adj[node]) {
            for (let c = 0; c < 26; c++) {
                const incoming = colorCount[node][c] + (colors.charCodeAt(neighbor) - 97 === c ? 1 : 0);
                if (incoming > colorCount[neighbor][c]) {
                    colorCount[neighbor][c] = incoming;
                }
            }
            inDeg[neighbor]--;
            if (inDeg[neighbor] === 0) {
                queue.push(neighbor);
            }
        }
    }

    return processed === n ? result : -1;
};
