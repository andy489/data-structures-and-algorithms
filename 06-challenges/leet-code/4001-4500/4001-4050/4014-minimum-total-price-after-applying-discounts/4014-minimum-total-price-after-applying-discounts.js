// https://leetcode.com/problems/minimum-total-price-after-applying-discounts/

// Solution: Sort and Pair Largest with Largest (Greedy) — O(n log n + m log m) time, O(1) extra space
/**
 * @param {number[]} prices
 * @param {number[]} discounts
 * @return {number}
 */
var minPrice = function(prices, discounts) {
    const n = prices.length;
    const m = discounts.length;
    prices.sort((p, q) => q - p);
    discounts.sort((p, q) => q - p);
    const k = Math.min(n, m);
    let scaledTotal = 0; // total price multiplied by 100, kept exact (at most 1e12)
    for (let i = 0; i < n; i++) {
        if (i < k) {
            scaledTotal += prices[i] * (100 - discounts[i]);
        } else {
            scaledTotal += prices[i] * 100;
        }
    }
    return scaledTotal / 100;
};
