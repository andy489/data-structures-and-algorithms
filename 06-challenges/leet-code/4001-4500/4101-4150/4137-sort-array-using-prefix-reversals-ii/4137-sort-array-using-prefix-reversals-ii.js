// https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/

/**
 * @param {number[]} nums
 * @param {number[]} pre
 * @param {number[]} cost
 * @return {number}
 */
var sortArray = function(nums, pre, cost) {
    const n = nums.length;
    let start = 0;
    let goal = 0;
    for (let i = 0; i < n; i++) {
        start |= nums[i] << (3 * i);
        goal |= i << (3 * i);
    }
    // binary min-heap of [dist, state]
    const heap = [];
    const push = (item) => {
        heap.push(item);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p][0] <= heap[i][0]) {
                break;
            }
            [heap[p], heap[i]] = [heap[i], heap[p]];
            i = p;
        }
    };
    const pop = () => {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0;
            while (true) {
                let smallest = i;
                const l = 2 * i + 1;
                const r = 2 * i + 2;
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
    const distByState = new Map();
    distByState.set(start, 0);
    push([0, start]);
    const arr = new Array(n);
    while (heap.length > 0) {
        const [d, state] = pop();
        if (d > distByState.get(state)) {
            continue;
        }
        if (state === goal) {
            return d;
        }
        for (let i = 0; i < n; i++) {
            arr[i] = (state >> (3 * i)) & 7;
        }
        for (let op = 0; op < pre.length; op++) {
            const len = pre[op];
            let next = state;
            for (let i = 0; i < len; i++) {
                next &= ~(7 << (3 * i));
                next |= arr[len - 1 - i] << (3 * i);
            }
            const nd = d + cost[op];
            if (!distByState.has(next) || nd < distByState.get(next)) {
                distByState.set(next, nd);
                push([nd, next]);
            }
        }
    }
    return -1;
};
