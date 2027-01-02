// https://leetcode.com/problems/earliest-signal-activation-times/

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} requiredSignals
 * @return {number[]}
 */
var earliestActivationTimes = function(n, edges, requiredSignals) {
    const graph = Array.from({length: n}, () => []);
    for (const [u, v, delay] of edges) {
        graph[u].push([v, delay]);
    }

    const ans = new Array(n).fill(-1);
    const received = new Array(n).fill(0);

    // binary min-heap of events [arrival time, node]; times stay below 10^14, exact in a double
    const heap = [];
    const push = function(time, node) {
        let i = heap.length;
        heap.push([time, node]);
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p][0] <= heap[i][0]) {
                break;
            }
            [heap[p], heap[i]] = [heap[i], heap[p]];
            i = p;
        }
    };
    const pop = function() {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0;
            while (true) {
                let smallest = i;
                const l = 2 * i + 1;
                const r = l + 1;
                if (l < heap.length && heap[l][0] < heap[smallest][0]) {
                    smallest = l;
                }
                if (r < heap.length && heap[r][0] < heap[smallest][0]) {
                    smallest = r;
                }
                if (smallest === i) {
                    break;
                }
                [heap[smallest], heap[i]] = [heap[i], heap[smallest]];
                i = smallest;
            }
        }
        return top;
    };

    push(0, 0);
    while (heap.length > 0) {
        const [t, u] = pop();
        if (ans[u] !== -1) {
            continue;
        }
        received[u]++;
        if (u === 0 || received[u] === requiredSignals[u]) {
            ans[u] = t;
            for (const [v, delay] of graph[u]) {
                if (ans[v] === -1) {
                    push(t + delay, v);
                }
            }
        }
    }
    return ans;
};
