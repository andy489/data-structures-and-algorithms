// https://leetcode.com/problems/count-shadow-pairs-i/

/**
 * @param {number[]} nums
 * @return {number}
 */
var shadowPairs = function (nums) {
    const n = nums.length;
    // stack of groups [value, count, sum of indices], values non-decreasing
    const stack = [];
    let result = 0;

    for (let j = 0; j <= n; j++) {
        while (stack.length > 0 && (j === n || stack[stack.length - 1][0] > nums[j])) {
            const [, c, indexSum] = stack.pop();
            result += c * (j - 1) - indexSum - (c * (c - 1)) / 2;
        }
        if (j === n) {
            break;
        }
        if (stack.length > 0 && stack[stack.length - 1][0] === nums[j]) {
            stack[stack.length - 1][1]++;
            stack[stack.length - 1][2] += j;
        } else {
            stack.push([nums[j], 1, j]);
        }
    }

    return result;
};
