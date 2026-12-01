// https://leetcode.com/problems/minimum-interval-to-include-each-query/

var minInterval = function(intervals, queries) {
    intervals.sort((a, b) => a[0] - b[0]);

    const q = queries.length;
    const indexedQueries = queries.map((val, i) => [val, i]);
    indexedQueries.sort((a, b) => a[0] - b[0]);

    // min-heap via sorted array simulation using a simple binary heap
    const heap = [];
    const heapPush = (item) => {
        heap.push(item);
        let i = heap.length - 1;
        while (i > 0) {
            const parent = (i - 1) >> 1;
            if (heap[parent][0] <= heap[i][0]) break;
            [heap[parent], heap[i]] = [heap[i], heap[parent]];
            i = parent;
        }
    };
    const heapPop = () => {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0;
            while (true) {
                let smallest = i;
                const l = 2 * i + 1, r = 2 * i + 2;
                if (l < heap.length && heap[l][0] < heap[smallest][0]) smallest = l;
                if (r < heap.length && heap[r][0] < heap[smallest][0]) smallest = r;
                if (smallest === i) break;
                [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
                i = smallest;
            }
        }
        return top;
    };

    const result = new Array(q).fill(-1);
    let intervalIdx = 0;
    const n = intervals.length;

    for (const [qVal, origIdx] of indexedQueries) {
        while (intervalIdx < n && intervals[intervalIdx][0] <= qVal) {
            const [left, right] = intervals[intervalIdx];
            heapPush([right - left + 1, right]);
            intervalIdx++;
        }
        while (heap.length > 0 && heap[0][1] < qVal) {
            heapPop();
        }
        if (heap.length > 0) {
            result[origIdx] = heap[0][0];
        }
    }

    return result;
};
