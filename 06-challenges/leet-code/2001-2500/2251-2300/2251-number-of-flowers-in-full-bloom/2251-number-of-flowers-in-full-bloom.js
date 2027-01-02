// https://leetcode.com/problems/number-of-flowers-in-full-bloom/

// index of the first element >= target (arr.length if none)
function firstAtLeast(arr, target) {
    let lo = 0;
    let hi = arr.length;
    while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (arr[mid] >= target) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo;
}

/**
 * @param {number[][]} flowers
 * @param {number[]} people
 * @return {number[]}
 */
var fullBloomFlowers = function(flowers, people) {
    const starts = Int32Array.from(flowers, (flower) => flower[0]).sort();
    const ends = Int32Array.from(flowers, (flower) => flower[1]).sort();

    return people.map((t) => firstAtLeast(starts, t + 1) - firstAtLeast(ends, t));
};
