// https://leetcode.com/problems/stone-game-viii/

var stoneGameVIII = function(stones) {
    const n = stones.length;
    // Build prefix sums in-place
    for (let i = 1; i < n; i++) {
        stones[i] += stones[i - 1];
    }
    // Scan right to left: best = suffix max of (prefix[i] - best)
    let best = stones[n - 1];
    for (let i = n - 2; i >= 1; i--) {
        best = Math.max(best, stones[i] - best);
    }
    return best;
};
