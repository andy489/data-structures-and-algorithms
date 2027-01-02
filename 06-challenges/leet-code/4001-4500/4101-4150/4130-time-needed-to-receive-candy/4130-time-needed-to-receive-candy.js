// https://leetcode.com/problems/time-needed-to-receive-candy/

/**
 * @param {number} numAdults
 * @param {number} numChildren
 * @return {number}
 */
var candyDistribution = function(numAdults, numChildren) {
    let adults = numAdults;
    let children = numChildren + 1; // Bob is the last child
    let time = 0;
    while (true) {
        // unused adult candies (if fewer than 4 adults remain) go to the children
        const cap = 8 + Math.max(0, 4 - adults);
        if (children <= cap) {
            return time;
        }
        children -= cap;
        adults -= Math.min(adults, 4);
        time += 5;
    }
};
