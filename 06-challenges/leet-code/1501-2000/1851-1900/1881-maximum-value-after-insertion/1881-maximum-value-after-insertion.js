// https://leetcode.com/problems/maximum-value-after-insertion/

var maxValue = function(n, x) {
    const negative = n[0] === '-';
    const start = negative ? 1 : 0;
    for (let i = start; i < n.length; i++) {
        const digit = Number(n[i]);
        if ((!negative && digit < x) || (negative && digit > x)) {
            return n.slice(0, i) + x + n.slice(i);
        }
    }
    return n + x;
};
