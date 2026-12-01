// https://leetcode.com/problems/process-tasks-using-servers/

// MinHeap helper
class MinHeap {
    constructor(comparator) {
        this.data = [];
        this.cmp = comparator;
    }
    push(val) {
        this.data.push(val);
        this._bubbleUp(this.data.length - 1);
    }
    pop() {
        const top = this.data[0];
        const last = this.data.pop();
        if (this.data.length > 0) {
            this.data[0] = last;
            this._sinkDown(0);
        }
        return top;
    }
    peek() { return this.data[0]; }
    isEmpty() { return this.data.length === 0; }
    _bubbleUp(i) {
        while (i > 0) {
            const parent = (i - 1) >> 1;
            if (this.cmp(this.data[i], this.data[parent]) < 0) {
                [this.data[i], this.data[parent]] = [this.data[parent], this.data[i]];
                i = parent;
            } else break;
        }
    }
    _sinkDown(i) {
        const n = this.data.length;
        while (true) {
            let smallest = i;
            const l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && this.cmp(this.data[l], this.data[smallest]) < 0) smallest = l;
            if (r < n && this.cmp(this.data[r], this.data[smallest]) < 0) smallest = r;
            if (smallest === i) break;
            [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
            i = smallest;
        }
    }
}

var assignTasks = function(servers, tasks) {
    // free heap: [weight, index]
    const free = new MinHeap((a, b) => a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]);
    // busy heap: [finishTime, weight, index]
    const busy = new MinHeap((a, b) => a[0] !== b[0] ? a[0] - b[0] : a[1] !== b[1] ? a[1] - b[1] : a[2] - b[2]);

    for (let i = 0; i < servers.length; i++) {
        free.push([servers[i], i]);
    }

    const ans = [];

    for (let j = 0; j < tasks.length; j++) {
        const time = j;

        // Release all servers that finished by 'time'
        while (!busy.isEmpty() && busy.peek()[0] <= time) {
            const done = busy.pop();
            free.push([done[1], done[2]]);
        }

        if (!free.isEmpty()) {
            const server = free.pop();
            ans.push(server[1]);
            busy.push([time + tasks[j], server[0], server[1]]);
        } else {
            // Advance time to the earliest finish
            const earliest = busy.pop();
            const nextTime = earliest[0];
            free.push([earliest[1], earliest[2]]);

            // Also release any other servers finishing at the same time
            while (!busy.isEmpty() && busy.peek()[0] === nextTime) {
                const done = busy.pop();
                free.push([done[1], done[2]]);
            }

            const server = free.pop();
            ans.push(server[1]);
            busy.push([nextTime + tasks[j], server[0], server[1]]);
        }
    }

    return ans;
};
