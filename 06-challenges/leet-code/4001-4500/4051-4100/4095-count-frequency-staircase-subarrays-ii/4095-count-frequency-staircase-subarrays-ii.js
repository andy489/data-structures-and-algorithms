// https://leetcode.com/problems/count-frequency-staircase-subarrays-ii/

/**
 * @param {number[]} nums
 * @return {number}
 */
var countStaircase = function (nums) {
    const n = nums.length;
    let maxValue = 0;
    for (const v of nums) {
        maxValue = Math.max(maxValue, v);
    }
    const size = maxValue + 1;

    // positions of every value, grouped together: positions of v are order[start[v]..start[v + 1])
    const start = new Int32Array(size + 1);
    for (const v of nums) {
        start[v + 1]++;
    }
    for (let v = 0; v < size; v++) {
        start[v + 1] += start[v];
    }

    const fill = Int32Array.from(start);
    const order = new Int32Array(n);
    const rank = new Int32Array(n);
    for (let p = 0; p < n; p++) {
        const v = nums[p];
        rank[p] = fill[v];
        order[fill[v]] = p;
        fill[v]++;
    }

    // next occurrence of the same value, n if none
    const nxt = new Int32Array(n);
    for (let p = 0; p < n; p++) {
        nxt[p] = rank[p] + 1 < start[nums[p] + 1] ? order[rank[p] + 1] : n;
    }

    const seenStamp = new Int32Array(size);
    let stamp = 0;
    let res = n; // every single element is a staircase

    for (let i = 0; i < n - 1; i++) {
        // nums[i] occurs once, nums[i + 1] occurs exactly twice inside [i, e]
        const lo = nxt[i + 1];
        const second = lo < n ? nxt[lo] : n;
        const hi = Math.min(nxt[i], second) - 1;
        if (lo > hi) {
            continue;
        }

        // smallest k >= 2 with i + k(k+1)/2 - 1 >= lo
        const need = lo - i + 1;
        let k = Math.floor((Math.sqrt(8 * need + 1) - 1) / 2);
        while ((k * (k + 1)) / 2 < need) {
            k++;
        }
        while (k > 2 && ((k - 1) * k) / 2 >= need) {
            k--;
        }
        let e = i + (k * (k + 1)) / 2 - 1;

        while (e <= hi) {
            stamp++;
            let distinct = 0;
            let ok = true;
            for (let p = i; p <= e; p++) {
                const v = nums[p];
                if (seenStamp[v] !== stamp) {
                    seenStamp[v] = stamp;
                    distinct++;
                    // the distinct-th occurrence must be inside [i, e], the next one outside
                    const q = rank[p] + distinct - 1;
                    const end = start[v + 1];
                    if (q >= end || order[q] > e || (q + 1 < end && order[q + 1] <= e)) {
                        ok = false;
                        break;
                    }
                }
            }
            if (ok) {
                res++;
            }
            k++;
            e += k;
        }
    }

    return res;
};
