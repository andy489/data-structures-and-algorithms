// https://leetcode.com/problems/lexicographically-largest-power-array/

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var largestPower = function (nums) {
    const power = new Array(15).fill(0);

    // ordered blocks: the order between blocks is fixed, the order inside a block is free
    let blocks = [nums.slice()];

    for (let i = 0; i < 15; i++) {
        const bit = 14 - i;
        const next = [];
        let prefixLen = 0;
        let stopped = false;

        for (const block of blocks) {
            if (stopped) {
                next.push(block);
                continue;
            }

            const withBit = [];
            const withoutBit = [];
            for (const num of block) {
                if ((num >> bit) & 1) {
                    withBit.push(num);
                } else {
                    withoutBit.push(num);
                }
            }

            prefixLen += withBit.length;
            if (withoutBit.length === 0) {
                next.push(withBit);
            } else {
                if (withBit.length > 0) {
                    next.push(withBit);
                }
                next.push(withoutBit);
                stopped = true;
            }
        }

        power[i] = prefixLen;
        blocks = next;
    }

    return power;
};
