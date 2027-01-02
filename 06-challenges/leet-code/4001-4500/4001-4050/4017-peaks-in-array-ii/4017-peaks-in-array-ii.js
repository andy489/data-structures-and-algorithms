// https://leetcode.com/problems/peaks-in-array-ii/

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var countOfPeaks = function(nums, queries) {
    const n = nums.length;
    let size = 1;
    while (size < n) {
        size <<= 1;
    }
    const firstPeak = new Array(2 * size).fill(-1); // leftmost peak in the node's range, -1 if none
    const lastPeak = new Array(2 * size).fill(-1);  // rightmost peak in the node's range, -1 if none
    const gapSum = new Array(2 * size).fill(0);     // sum of (next - cur) * cur over consecutive peaks inside the node

    const setLeaf = function(k) {
        if (k >= 1 && k <= n - 2 && nums[k] > nums[k - 1] && nums[k] > nums[k + 1]) {
            firstPeak[k + size] = k;
            lastPeak[k + size] = k;
        } else {
            firstPeak[k + size] = -1;
            lastPeak[k + size] = -1;
        }
    };

    const pull = function(node) {
        const left = 2 * node;
        const right = 2 * node + 1;
        if (firstPeak[left] === -1) {
            firstPeak[node] = firstPeak[right];
            lastPeak[node] = lastPeak[right];
            gapSum[node] = gapSum[right];
        } else if (firstPeak[right] === -1) {
            firstPeak[node] = firstPeak[left];
            lastPeak[node] = lastPeak[left];
            gapSum[node] = gapSum[left];
        } else {
            firstPeak[node] = firstPeak[left];
            lastPeak[node] = lastPeak[right];
            gapSum[node] = gapSum[left] + gapSum[right] + (firstPeak[right] - lastPeak[left]) * lastPeak[left];
        }
    };

    for (let k = 0; k < n; k++) {
        setLeaf(k);
    }
    for (let node = size - 1; node >= 1; node--) {
        pull(node);
    }

    const answer = [];
    for (const query of queries) {
        if (query[0] === 2) {
            nums[query[1]] = query[2];
            for (let k = Math.max(0, query[1] - 1); k <= Math.min(n - 1, query[1] + 1); k++) {
                setLeaf(k);
                for (let node = (k + size) >> 1; node >= 1; node >>= 1) {
                    pull(node);
                }
            }
        } else {
            const l = query[1];
            const r = query[2];
            // peaks strictly inside (l, r), i.e. positions l + 1 .. r - 1
            let accFirst = -1;
            let accLast = -1;
            let accSum = 0;
            const leftNodes = [];
            const rightNodes = [];
            for (let a = l + 1 + size, b = r + size; a < b; a >>= 1, b >>= 1) {
                if ((a & 1) === 1) {
                    leftNodes.push(a++);
                }
                if ((b & 1) === 1) {
                    rightNodes.push(--b);
                }
            }
            rightNodes.reverse();
            for (const node of leftNodes.concat(rightNodes)) {
                if (firstPeak[node] === -1) {
                    continue;
                }
                if (accLast === -1) {
                    accFirst = firstPeak[node];
                    accSum = gapSum[node];
                } else {
                    accSum += gapSum[node] + (firstPeak[node] - accLast) * accLast;
                }
                accLast = lastPeak[node];
            }
            if (accLast === -1) {
                answer.push(0);
            } else {
                answer.push(accSum - l * (accLast - accFirst) + (r - accLast) * (accLast - l));
            }
        }
    }
    return answer;
};
