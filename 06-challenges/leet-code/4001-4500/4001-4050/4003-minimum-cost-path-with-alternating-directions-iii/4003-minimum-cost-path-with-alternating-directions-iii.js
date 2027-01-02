// https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} penalty
 * @return {number}
 */
var minCost = function(m, n, penalty) {
    // state = (i * n + j) * 2 + p, p = 0: next action is odd, p = 1: next action is even
    const dist = new Array(m * n * 2).fill(Infinity);
    dist[0] = 1;

    // binary min-heap of [distance, state] pairs
    const heap = [[1, 0]];
    const push = (item) => {
        heap.push(item);
        let child = heap.length - 1;
        while (child > 0) {
            const parent = (child - 1) >> 1;
            if (heap[parent][0] <= heap[child][0]) {
                break;
            }
            [heap[parent], heap[child]] = [heap[child], heap[parent]];
            child = parent;
        }
    };
    const pop = () => {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let parent = 0;
            while (true) {
                let smallest = parent;
                const left = 2 * parent + 1;
                const right = left + 1;
                if (left < heap.length && heap[left][0] < heap[smallest][0]) {
                    smallest = left;
                }
                if (right < heap.length && heap[right][0] < heap[smallest][0]) {
                    smallest = right;
                }
                if (smallest === parent) {
                    break;
                }
                [heap[parent], heap[smallest]] = [heap[smallest], heap[parent]];
                parent = smallest;
            }
        }
        return top;
    };

    // the first two directions (down, right) follow the odd rule, the last two (up, left) follow the even rule
    const di = [1, 0, -1, 0];
    const dj = [0, 1, 0, -1];
    while (heap.length > 0) {
        const [d, state] = pop();
        if (d > dist[state]) {
            continue;
        }
        const p = state & 1;
        const cell = state >> 1;
        const i = Math.floor(cell / n);
        const j = cell % n;
        if (i === m - 1 && j === n - 1) {
            return d;
        }
        const nextP = p ^ 1;

        // wait in place
        const waitState = cell * 2 + nextP;
        const waitCost = d + penalty[i][j];
        if (waitCost < dist[waitState]) {
            dist[waitState] = waitCost;
            push([waitCost, waitState]);
        }

        for (let dir = 0; dir < 4; dir++) {
            const ni = i + di[dir];
            const nj = j + dj[dir];
            if (ni < 0 || ni >= m || nj < 0 || nj >= n) {
                continue;
            }
            const follows = (dir < 2) === (p === 0);
            let cost = d + (ni + 1) * (nj + 1);
            if (!follows) {
                cost += penalty[i][j];
            }
            const nextState = (ni * n + nj) * 2 + nextP;
            if (cost < dist[nextState]) {
                dist[nextState] = cost;
                push([cost, nextState]);
            }
        }
    }
    return -1;
};
