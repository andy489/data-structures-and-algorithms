// https://leetcode.com/problems/maximize-pair-strength-using-gcd/

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxPairStrength = function(nums) {
    const gcd = (a, b) => {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };
    const n = nums.length;
    let best = 0;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const g = gcd(nums[i], nums[j]);
            const strength = (nums[i] / g) * (nums[j] / g); // at most 10^10, exact in a double
            if (strength > best) {
                best = strength;
            }
        }
    }
    return best;
};
