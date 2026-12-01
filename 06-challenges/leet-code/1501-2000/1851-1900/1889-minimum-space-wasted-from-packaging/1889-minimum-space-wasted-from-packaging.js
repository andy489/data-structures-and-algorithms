// https://leetcode.com/problems/minimum-space-wasted-from-packaging/

var minWastedSpace = function(packages, boxes) {
    const MOD = 1_000_000_007n;
    packages.sort((a, b) => a - b);
    const n = packages.length;
    const prefix = new Array(n + 1).fill(0n);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + BigInt(packages[i]);
    }

    function upperBound(arr, target) {
        let lo = 0, hi = arr.length;
        while (lo < hi) {
            const mid = (lo + hi) >>> 1;
            if (arr[mid] <= target) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        return lo;
    }

    let best = -1n;
    for (const supplier of boxes) {
        supplier.sort((a, b) => a - b);
        if (supplier[supplier.length - 1] < packages[n - 1]) {
            continue;
        }
        let waste = 0n;
        let prev = 0;
        for (const box of supplier) {
            const pos = upperBound(packages, box);
            if (pos === prev) {
                continue;
            }
            const count = BigInt(pos - prev);
            const sumPkgs = prefix[pos] - prefix[prev];
            waste += count * BigInt(box) - sumPkgs;
            prev = pos;
        }
        if (best === -1n || waste < best) {
            best = waste;
        }
    }
    if (best === -1n) {
        return -1;
    }
    return Number(best % MOD);
};
