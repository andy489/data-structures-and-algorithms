// https://leetcode.com/problems/k-th-digit-in-infinite-string/

/**
 * @param {number} k
 * @return {number}
 */
var kthDigit = function(k) {
    if (k <= 9) {
        return k; // block 0 is just 1..9
    }
    k -= 9;
    let d = 2; // number of digits of every integer in the current group of blocks
    let firstBlock = 1; // first block whose integers have d digits
    while (k > 9 * firstBlock * 10 * d) {
        k -= 9 * firstBlock * 10 * d; // 9 * firstBlock blocks, 10 integers each, d digits each
        d++;
        firstBlock *= 10;
    }
    const width = 10 * d; // digits per block
    const block = firstBlock + Math.floor((k - 1) / width);
    const offset = (k - 1) % width;
    const q = Math.floor(offset / d); // which integer inside the block, in append order
    const digitIdx = offset % d;
    const number = block % 2 === 0 ? 10 * block + q : 10 * block + 9 - q;
    return Number(String(number)[digitIdx]);
};
