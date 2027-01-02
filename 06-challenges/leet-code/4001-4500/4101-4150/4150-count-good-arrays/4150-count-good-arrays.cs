// https://leetcode.com/problems/count-good-arrays/

// Solution: DP over Last Value — O(n · M) time, O(M) space, M = max(nums[i]) = 100
public class Solution {
    public int CountGoodArrays(int[] nums) {
        const int MOD = 1_000_000_007;
        int maxVal = 100;
        // ways[v] = number of good prefixes ending with value v
        long[] ways = new long[maxVal + 2];
        for (int v = 1; v <= nums[0]; v++) {
            ways[v] = 1;
        }
        for (int i = 1; i < nums.Length; i++) {
            long[] next = new long[maxVal + 2];
            for (int v = 1; v <= nums[i]; v++) {
                next[v] = (ways[v - 1] + ways[v] + ways[v + 1]) % MOD;
            }
            ways = next;
        }
        long total = 0;
        for (int v = 1; v <= maxVal; v++) {
            total += ways[v];
        }
        return (int)(total % MOD);
    }
}
