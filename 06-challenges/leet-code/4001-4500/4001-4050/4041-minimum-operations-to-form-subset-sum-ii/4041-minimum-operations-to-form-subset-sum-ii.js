// https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/

/**
 * @param {number[]} nums
 * @param {number} sum
 * @return {number}
 */
var minOperations = function(nums, sum) {
    const INF = 1e9;
    let best = new Array(sum + 1).fill(INF); // best[s] = min operations so that the chosen elements add up to s
    best[0] = 0;

    const relax = (nextBest, value, cost) => {
        for (let s = value; s <= sum; s++) {
            if (best[s - value] + cost < nextBest[s]) {
                nextBest[s] = best[s - value] + cost;
            }
        }
    };

    for (const x of nums) {
        const nextBest = best.slice(); // the element may also be left out of the subset
        let half = x;
        let divisions = 0;
        while (half > 0) { // the element becomes (x >> divisions) << multiplications
            let value = half;
            let cost = divisions;
            while (value <= sum) {
                relax(nextBest, value, cost);
                value *= 2;
                cost++;
            }
            half = Math.floor(half / 2);
            divisions++;
        }
        best = nextBest;
    }
    return best[sum] >= INF ? -1 : best[sum];
};
