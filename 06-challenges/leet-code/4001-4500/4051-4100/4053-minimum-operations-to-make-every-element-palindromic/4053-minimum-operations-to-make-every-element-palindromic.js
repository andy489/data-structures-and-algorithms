// https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/

const buildPalindromes = () => {
    const evens = [];
    const odds = [];
    for (let len = 1; len <= 10; len++) {
        const halfLen = Math.floor((len + 1) / 2);
        const lo = 10 ** (halfLen - 1);
        const hi = lo * 10;
        for (let half = lo; half < hi; half++) {
            const text = String(half);
            const tail = len % 2 === 1 ? text.slice(0, -1) : text;
            const pal = Number(text + tail.split("").reverse().join(""));
            if (pal % 2 === 0) {
                evens.push(pal);
            } else {
                odds.push(pal);
            }
        }
    }
    return [evens, odds];
};

const [EVENS, ODDS] = buildPalindromes();

/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
    let total = 0;
    for (const x of nums) {
        const pals = x % 2 === 0 ? EVENS : ODDS;
        let l = 0;
        let r = pals.length;
        while (l < r) {
            const mid = (l + r) >>> 1;
            if (pals[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        let best = Infinity;
        if (l < pals.length) {
            best = pals[l] - x;
        }
        if (l > 0) {
            best = Math.min(best, x - pals[l - 1]);
        }
        total += best / 2;
    }
    return total;
};
