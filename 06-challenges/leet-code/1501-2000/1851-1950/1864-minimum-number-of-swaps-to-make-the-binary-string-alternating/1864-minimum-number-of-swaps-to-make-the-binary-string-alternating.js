// https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/

var minSwaps = function(s) {
    let ones = 0;
    for (const c of s) {
        if (c === '1') ones++;
    }
    const zeros = s.length - ones;
    if (Math.abs(ones - zeros) > 1) return -1;

    function countMismatches(startChar) {
        let mismatches = 0;
        let expected = startChar;
        for (const c of s) {
            if (c !== expected) mismatches++;
            expected = expected === '0' ? '1' : '0';
        }
        return mismatches;
    }

    if (ones > zeros) return countMismatches('1') / 2;
    if (zeros > ones) return countMismatches('0') / 2;
    return Math.min(countMismatches('0'), countMismatches('1')) / 2;
};
