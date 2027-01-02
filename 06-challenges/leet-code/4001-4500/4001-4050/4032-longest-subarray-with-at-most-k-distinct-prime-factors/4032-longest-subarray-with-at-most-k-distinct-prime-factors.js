// https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestSubarray = function(nums, k) {
    let limit = 0;
    for (const x of nums) {
        limit = Math.max(limit, x);
    }
    // smallest prime factor of every number up to limit
    const spf = new Int32Array(limit + 1);
    for (let i = 0; i <= limit; i++) {
        spf[i] = i;
    }
    for (let i = 2; i * i <= limit; i++) {
        if (spf[i] === i) {
            for (let j = i * i; j <= limit; j += i) {
                if (spf[j] === j) {
                    spf[j] = i;
                }
            }
        }
    }

    const countByPrime = new Int32Array(limit + 1); // how many window elements are divisible by the prime
    let distinct = 0; // number of primes with a non-zero count
    let ans = 0;
    let left = 0;
    for (let right = 0; right < nums.length; right++) {
        let x = nums[right];
        while (x > 1) {
            const p = spf[x];
            if (countByPrime[p] === 0) {
                distinct++;
            }
            countByPrime[p]++;
            while (x % p === 0) {
                x = x / p;
            }
        }
        while (distinct > k) {
            let y = nums[left++];
            while (y > 1) {
                const p = spf[y];
                countByPrime[p]--;
                if (countByPrime[p] === 0) {
                    distinct--;
                }
                while (y % p === 0) {
                    y = y / p;
                }
            }
        }
        ans = Math.max(ans, right - left + 1);
    }
    return ans;
};
