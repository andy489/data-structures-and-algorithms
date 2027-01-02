// https://leetcode.com/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/

// Solution: Prefix-Remainder Counting + Run Correction — O(n) time, O(n) space
public class Solution {
    public long NumGoodSubarrays(int[] nums, int k) {
        int n = nums.Length;
        // all good subarrays counted by position
        Dictionary<long, int> countByRemainder = new Dictionary<long, int>();
        countByRemainder[0] = 1;
        long remainder = 0;
        long total = 0;
        foreach (int x in nums) {
            remainder = (remainder + x) % k;
            int seen = countByRemainder.GetValueOrDefault(remainder);
            total += seen;
            countByRemainder[remainder] = seen + 1;
        }
        // inside each run of equal values, replace positional count by distinct count
        int i = 0;
        while (i < n) {
            int j = i;
            while (j < n && nums[j] == nums[i]) {
                j++;
            }
            long m = j - i;
            long step = k / Gcd(k, nums[i]);
            long cnt = m / step;
            long byPosition = cnt * (m + 1) - step * cnt * (cnt + 1) / 2;
            total += cnt - byPosition;
            i = j;
        }
        return total;
    }

    private long Gcd(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
}
