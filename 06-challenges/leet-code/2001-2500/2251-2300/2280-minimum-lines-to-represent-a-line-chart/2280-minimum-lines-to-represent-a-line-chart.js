// https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/

/**
 * @param {number[][]} stockPrices
 * @return {number}
 */
var minimumLines = function(stockPrices) {
    const n = stockPrices.length;
    if (n === 1) {
        return 0;
    }
    stockPrices.sort((a, b) => a[0] - b[0]);
    let lines = 1;
    for (let i = 2; i < n; i++) {
        // products can reach 1e18 (> 2^53), so compare them as BigInt
        const dx1 = BigInt(stockPrices[i - 1][0] - stockPrices[i - 2][0]);
        const dy1 = BigInt(stockPrices[i - 1][1] - stockPrices[i - 2][1]);
        const dx2 = BigInt(stockPrices[i][0] - stockPrices[i - 1][0]);
        const dy2 = BigInt(stockPrices[i][1] - stockPrices[i - 1][1]);
        if (dx1 * dy2 !== dx2 * dy1) {
            lines++;
        }
    }
    return lines;
};
