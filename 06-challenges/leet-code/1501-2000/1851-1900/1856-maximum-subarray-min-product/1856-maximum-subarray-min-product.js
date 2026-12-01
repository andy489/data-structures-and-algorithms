// https://leetcode.com/problems/maximum-subarray-min-product/

var maxSumMinProduct = function(nums) {
    const MOD = 1_000_000_007n;
    const n = nums.length;

    const prefix = new Array(n + 1).fill(0n);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + BigInt(nums[i]);
    }

    const left = new Int32Array(n).fill(-1);
    const right = new Int32Array(n).fill(n);
    const stack = [];

    for (let i = 0; i < n; i++) {
        while (stack.length > 0 && nums[stack[stack.length - 1]] >= nums[i]) {
            stack.pop();
        }
        left[i] = stack.length > 0 ? stack[stack.length - 1] : -1;
        stack.push(i);
    }

    stack.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (stack.length > 0 && nums[stack[stack.length - 1]] > nums[i]) {
            stack.pop();
        }
        right[i] = stack.length > 0 ? stack[stack.length - 1] : n;
        stack.push(i);
    }

    let ans = 0n;
    for (let i = 0; i < n; i++) {
        const subarraySum = prefix[right[i]] - prefix[left[i] + 1];
        const minProduct = BigInt(nums[i]) * subarraySum;
        if (minProduct > ans) {
            ans = minProduct;
        }
    }

    return Number(ans % MOD);
};
