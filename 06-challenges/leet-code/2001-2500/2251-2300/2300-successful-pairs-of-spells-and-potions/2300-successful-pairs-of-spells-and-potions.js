// https://leetcode.com/problems/successful-pairs-of-spells-and-potions/

// Solution: Sort Potions + Binary Search — O((n + m) log m) time, O(1) extra space
/**
 * @param {number[]} spells
 * @param {number[]} potions
 * @param {number} success
 * @return {number[]}
 */
var successfulPairs = function (spells, potions, success) {
    const m = potions.length;
    potions.sort((a, b) => a - b);

    const pairs = new Array(spells.length);
    for (let i = 0; i < spells.length; i++) {
        const need = Math.ceil(success / spells[i]);
        let lo = 0;
        let hi = m;
        while (lo < hi) {
            const mid = (lo + hi) >>> 1;
            if (potions[mid] >= need) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        pairs[i] = m - lo;
    }
    return pairs;
};

// Solution 2: Sort Both + Two Pointers — O(n log n + m log m) time, O(n) space
var successfulPairs2 = function (spells, potions, success) {
    const m = potions.length;
    potions.sort((a, b) => a - b);

    const order = spells.map((_, i) => i).sort((a, b) => spells[a] - spells[b]);
    const pairs = new Array(spells.length);
    let p = m;
    for (const i of order) {
        while (p > 0 && spells[i] * potions[p - 1] >= success) {
            p--;
        }
        pairs[i] = m - p;
    }
    return pairs;
};
