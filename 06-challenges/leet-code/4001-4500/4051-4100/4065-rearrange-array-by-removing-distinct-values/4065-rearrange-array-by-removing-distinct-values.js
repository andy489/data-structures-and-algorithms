// https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var rearrangeArray = function (nums) {
    const maxVal = Math.max(...nums);
    const countByValue = new Array(maxVal + 1).fill(0);
    for (const x of nums) {
        countByValue[x]++;
    }

    const ans = [];
    while (ans.length < nums.length) {
        for (let v = 1; v <= maxVal; v++) {
            if (countByValue[v] > 0) {
                ans.push(v);
                countByValue[v]--;
            }
        }
    }

    return ans;
};
