// https://leetcode.com/problems/maximum-valid-split-positions-ii/

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxValidSplits = function(nums) {
    const gcd = (a, b) => {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };

    // counts[k] = number of valid gaps s in [1, k] (or [1, k - 1]) after removing a[k]
    const countLeft = (a, skipAdjacent) => {
        const n = a.length;
        const prefix = new Array(n + 1).fill(0);
        const suffix = new Array(n + 1).fill(0);
        for (let i = 0; i < n; i++) {
            prefix[i + 1] = gcd(prefix[i], a[i]);
        }
        for (let i = n - 1; i >= 0; i--) {
            suffix[i] = gcd(suffix[i + 1], a[i]);
        }

        const firstPrefixIdx = new Map();
        const lastPrefixIdx = new Map();
        for (let s = 1; s <= n; s++) {
            if (!firstPrefixIdx.has(prefix[s])) {
                firstPrefixIdx.set(prefix[s], s);
            }
            lastPrefixIdx.set(prefix[s], s);
        }

        const counts = new Array(n).fill(0);
        // groups: gcd(a[s..k-1]) == groupGcd[j] for every s in [groupLo[j], groupHi[j]]
        const groupGcd = new Array(64).fill(0);
        const groupLo = new Array(64).fill(0);
        const groupHi = new Array(64).fill(0);
        let groupCount = 0;
        for (let k = 0; k < n; k++) {
            if (k > 0) {
                const x = a[k - 1];
                groupGcd[groupCount] = x;
                groupLo[groupCount] = k - 1;
                groupHi[groupCount] = k - 1;
                groupCount++;
                let write = 0;
                for (let j = 0; j < groupCount; j++) {
                    const g = gcd(groupGcd[j], x);
                    if (write > 0 && groupGcd[write - 1] === g) {
                        groupHi[write - 1] = groupHi[j];
                    } else {
                        groupGcd[write] = g;
                        groupLo[write] = groupLo[j];
                        groupHi[write] = groupHi[j];
                        write++;
                    }
                }
                groupCount = write;
            }

            const top = (skipAdjacent || k === n - 1) ? k - 1 : k;
            const rightOfGap = suffix[k + 1];
            let total = 0;
            for (let j = 0; j < groupCount; j++) {
                const l = Math.max(groupLo[j], 1);
                const r = Math.min(groupHi[j], top);
                if (l > r) {
                    continue;
                }
                const need = gcd(groupGcd[j], rightOfGap);
                if (firstPrefixIdx.has(need)) {
                    const from = Math.max(l, firstPrefixIdx.get(need));
                    const to = Math.min(r, lastPrefixIdx.get(need));
                    if (from <= to) {
                        total += to - from + 1;
                    }
                }
            }
            if (top === k && k >= 1 && prefix[k] === rightOfGap) {
                total++;
            }
            counts[k] = total;
        }
        return counts;
    };

    const n = nums.length;
    const prefix = new Array(n + 1).fill(0);
    const suffix = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = gcd(prefix[i], nums[i]);
    }
    for (let i = n - 1; i >= 0; i--) {
        suffix[i] = gcd(suffix[i + 1], nums[i]);
    }

    // no removal
    let best = 0;
    for (let s = 1; s < n; s++) {
        if (prefix[s] === suffix[s]) {
            best++;
        }
    }

    // removed element on the right side of the gap / on the left side (mirrored)
    const leftCounts = countLeft(nums, false);
    const rightCounts = countLeft(nums.slice().reverse(), true);
    for (let k = 0; k < n; k++) {
        best = Math.max(best, leftCounts[k] + rightCounts[n - 1 - k]);
    }
    return best;
};
