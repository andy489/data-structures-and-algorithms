// https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubarray = function (nums) {
    const maxVal = Math.max(...nums);
    const countByValue = new Array(maxVal + 1).fill(0);

    // does the window contain a bad triple that uses the value v of the newest element?
    const hasViolation = (v) => {
        // v = a + b with a, b at two other indices
        for (let a = 1; a <= Math.floor(v / 2); a++) {
            const b = v - a;
            if (a === b) {
                if (countByValue[a] >= 2) {
                    return true;
                }
            } else if (countByValue[a] > 0 && countByValue[b] > 0) {
                return true;
            }
        }

        // v + b = c with b and c at two other indices
        for (let b = 1; b <= maxVal - v; b++) {
            const available = countByValue[b] - (b === v ? 1 : 0);
            if (available > 0 && countByValue[v + b] > 0) {
                return true;
            }
        }

        return false;
    };

    let best = 0;
    let left = 0;
    for (let right = 0; right < nums.length; right++) {
        const v = nums[right];
        countByValue[v]++;
        while (hasViolation(v)) {
            countByValue[nums[left]]--;
            left++;
        }
        best = Math.max(best, right - left + 1);
    }

    return best;
};
