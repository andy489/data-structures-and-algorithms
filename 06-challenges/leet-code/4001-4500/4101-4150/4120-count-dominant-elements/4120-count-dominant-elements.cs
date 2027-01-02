// https://leetcode.com/problems/count-dominant-elements/

// Solution: Direct Simulation with Integer Comparison — O(n) time, O(1) space
public class Solution {
    public int CountDominantElements(int[] nums) {
        int n = nums.Length;
        int ans = 0;
        for (int i = 0; i < n; i++) {
            int sum = 0;
            int cnt = 0;
            if (i > 0) {
                sum += nums[i - 1];
                cnt++;
            }
            if (i < n - 1) {
                sum += nums[i + 1];
                cnt++;
            }
            if (cnt == 0 || nums[i] * cnt >= sum) {
                ans++;
            }
        }
        return ans;
    }
}
