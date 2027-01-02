// https://leetcode.com/problems/count-no-zero-pairs-that-sum-to-n/

/**
 * @param {number} n
 * @return {number}
 */
var countNoZeroPairs = function(n) {
    // dp[carry * 4 + aEnded * 2 + bEnded] = number of ways for the columns processed so far
    // (counts stay below n <= 10^15 < 2^53, so plain numbers are exact)
    let dp = new Array(8).fill(0);
    dp[0] = 1;
    let first = true;
    while (n > 0) {
        const d = n % 10;
        n = Math.floor(n / 10);
        const next = new Array(8).fill(0);
        for (let state = 0; state < 8; state++) {
            if (dp[state] === 0) {
                continue;
            }
            const carry = Math.floor(state / 4);
            const aEnded = Math.floor(state / 2) % 2;
            const bEnded = state % 2;
            for (let newA = aEnded; newA <= 1; newA++) {
                if (first && newA === 1) {
                    continue; // a has at least one digit
                }
                for (let newB = bEnded; newB <= 1; newB++) {
                    if (first && newB === 1) {
                        continue; // b has at least one digit
                    }
                    const aLo = newA === 1 ? 0 : 1;
                    const aHi = newA === 1 ? 0 : 9;
                    const bLo = newB === 1 ? 0 : 1;
                    const bHi = newB === 1 ? 0 : 9;
                    for (let da = aLo; da <= aHi; da++) {
                        for (let db = bLo; db <= bHi; db++) {
                            const sum = da + db + carry;
                            if (sum % 10 === d) {
                                next[Math.floor(sum / 10) * 4 + newA * 2 + newB] += dp[state];
                            }
                        }
                    }
                }
            }
        }
        dp = next;
        first = false;
    }
    let result = 0;
    for (let state = 0; state < 4; state++) {
        result += dp[state]; // carry must be 0 after the last column
    }
    return result;
};
