// https://leetcode.com/problems/sum-of-elements-with-frequency-divisible-by-k/

// Solution: Frequency Count — O(n + V) time, O(V) space
public class Solution {
    public int SumDivisibleByK(int[] nums, int k) {
        int[] countByValue = new int[101];
        foreach (int x in nums) {
            countByValue[x]++;
        }
        int sum = 0;
        for (int v = 1; v <= 100; v++) {
            int f = countByValue[v];
            if (f > 0 && f % k == 0) {
                sum += v * f;
            }
        }
        return sum;
    }
}
