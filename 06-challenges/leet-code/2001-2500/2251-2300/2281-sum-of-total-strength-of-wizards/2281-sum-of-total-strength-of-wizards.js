// https://leetcode.com/problems/sum-of-total-strength-of-wizards/

/**
 * @param {number[]} strength
 * @return {number}
 */
var totalStrength = function(strength) {
    const MOD = 1000000007n;
    const n = strength.length;
    // products of two residues exceed 2^53, so all arithmetic uses BigInt
    const prefix = new Array(n + 1).fill(0n);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = (prefix[i] + BigInt(strength[i])) % MOD;
    }
    const prefixOfPrefix = new Array(n + 2).fill(0n);
    for (let k = 0; k <= n; k++) {
        prefixOfPrefix[k + 1] = (prefixOfPrefix[k] + prefix[k]) % MOD;
    }
    const left = new Array(n).fill(-1);
    const right = new Array(n).fill(n);
    const stack = [];
    for (let i = 0; i < n; i++) {
        while (stack.length > 0 && strength[stack[stack.length - 1]] >= strength[i]) {
            right[stack.pop()] = i; // next smaller or equal
        }
        left[i] = stack.length > 0 ? stack[stack.length - 1] : -1; // previous strictly smaller
        stack.push(i);
    }
    let answer = 0n;
    for (let i = 0; i < n; i++) {
        const rightSum = prefixOfPrefix[right[i] + 1] - prefixOfPrefix[i + 1];
        const leftSum = prefixOfPrefix[i + 1] - prefixOfPrefix[left[i] + 1];
        const total = BigInt(i - left[i]) * rightSum - BigInt(right[i] - i) * leftSum;
        answer = (answer + BigInt(strength[i]) * (((total % MOD) + MOD) % MOD)) % MOD;
    }
    return Number(answer);
};
