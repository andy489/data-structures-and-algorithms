// https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/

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
        let value = x;
        let cost = 0;
        while (value <= sum) { // multiply: x, 2x, 4x, ...
            relax(nextBest, value, cost);
            value *= 2;
            cost++;
        }
        value = Math.floor(x / 2);
        cost = 1;
        while (value > 0) { // divide: x/2, x/4, ...
            if (value <= sum) {
                relax(nextBest, value, cost);
            }
            value = Math.floor(value / 2);
            cost++;
        }
        best = nextBest;
    }
    return best[sum] >= INF ? -1 : best[sum];
};
