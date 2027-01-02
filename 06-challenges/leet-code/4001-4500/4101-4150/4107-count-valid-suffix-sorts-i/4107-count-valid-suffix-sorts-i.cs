// https://leetcode.com/problems/count-valid-suffix-sorts-i/

// Solution: Common Prefix + Non-Increasing Tail + Multiset Check — O(n) time, O(V) space
public class Solution {
    public int CountSuffix(int[] nums, int[] target) {
        int n = nums.Length;

        int[] balanceByValue = new int[100001];
        for (int i = 0; i < n; i++) {
            balanceByValue[nums[i]]++;
            balanceByValue[target[i]]--;
        }
        foreach (int count in balanceByValue) {
            if (count != 0) {
                return 0;
            }
        }

        int p = 0; // length of the longest common prefix
        while (p < n && nums[p] == target[p]) {
            p++;
        }

        int q = n - 1; // start of the maximal non-increasing tail of target
        while (q > 0 && target[q - 1] >= target[q]) {
            q--;
        }

        return Math.Max(0, Math.Min(p, n - 1) - q + 1);
    }
}
