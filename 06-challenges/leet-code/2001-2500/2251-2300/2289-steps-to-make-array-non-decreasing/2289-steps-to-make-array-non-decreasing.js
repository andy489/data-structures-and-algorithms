// https://leetcode.com/problems/steps-to-make-array-non-decreasing/

/**
 * @param {number[]} nums
 * @return {number}
 */
var totalSteps = function(nums) {
    const n = nums.length;
    const stackValue = new Array(n);
    const stackSteps = new Array(n);
    let top = 0; // number of elements currently on the stack
    let answer = 0;
    for (let i = 0; i < n; i++) {
        let cur = 0;
        while (top > 0 && stackValue[top - 1] <= nums[i]) {
            top--;
            cur = Math.max(cur, stackSteps[top]);
        }
        const steps = top === 0 ? 0 : cur + 1;
        stackValue[top] = nums[i];
        stackSteps[top] = steps;
        top++;
        answer = Math.max(answer, steps);
    }
    return answer;
};
