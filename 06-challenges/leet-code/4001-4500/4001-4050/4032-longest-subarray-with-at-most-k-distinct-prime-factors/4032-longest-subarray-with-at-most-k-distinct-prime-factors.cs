// https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/

// Solution: Sieve + Sliding Window — O(M log log M + n log M) time, O(M) space
public class Solution {
    public int LongestSubarray(int[] nums, int k) {
        int limit = 0;
        foreach (int x in nums) {
            limit = Math.Max(limit, x);
        }
        // smallest prime factor of every number up to limit
        int[] spf = new int[limit + 1];
        for (int i = 0; i <= limit; i++) {
            spf[i] = i;
        }
        for (int i = 2; (long) i * i <= limit; i++) {
            if (spf[i] == i) {
                for (int j = i * i; j <= limit; j += i) {
                    if (spf[j] == j) {
                        spf[j] = i;
                    }
                }
            }
        }

        int[] countByPrime = new int[limit + 1]; // how many window elements are divisible by the prime
        int distinct = 0; // number of primes with a non-zero count
        int ans = 0;
        int left = 0;
        for (int right = 0; right < nums.Length; right++) {
            int x = nums[right];
            while (x > 1) {
                int p = spf[x];
                if (countByPrime[p] == 0) {
                    distinct++;
                }
                countByPrime[p]++;
                while (x % p == 0) {
                    x /= p;
                }
            }
            while (distinct > k) {
                int y = nums[left++];
                while (y > 1) {
                    int p = spf[y];
                    countByPrime[p]--;
                    if (countByPrime[p] == 0) {
                        distinct--;
                    }
                    while (y % p == 0) {
                        y /= p;
                    }
                }
            }
            ans = Math.Max(ans, right - left + 1);
        }
        return ans;
    }
}
