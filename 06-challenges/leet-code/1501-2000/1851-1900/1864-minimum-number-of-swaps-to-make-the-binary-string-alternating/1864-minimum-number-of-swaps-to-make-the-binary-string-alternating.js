// https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/

// Solution: Greedy Mismatch Count — O(n) time, O(1) space
var minSwaps = function(s) {
    const n = s.length;
    let ones = 0;

    for (const c of s) {
        if (c === '1') {
            ones++;
        }
    }

    const zeros = n - ones;

    function countMismatches(startChar) {
        let mismatches = 0;
        let expected = startChar;

        for (const c of s) {
            if (c !== expected) {
                mismatches++;
            }
            expected = expected === '0' ? '1' : '0';
        }

        return mismatches;
    }

    if (n % 2 === 0) {
        if (ones !== zeros) {
            return -1;
        }
        return Math.min(countMismatches('0'), countMismatches('1')) / 2;
    }

    if (Math.abs(ones - zeros) !== 1) {
        return -1;
    }

    const startChar = ones > zeros ? '1' : '0';
    return countMismatches(startChar) / 2;
};
