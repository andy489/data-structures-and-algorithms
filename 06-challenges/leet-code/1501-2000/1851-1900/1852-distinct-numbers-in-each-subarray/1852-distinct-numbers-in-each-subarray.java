// https://leetcode.com/problems/distinct-numbers-in-each-subarray/

// Solution: Sliding Window with Frequency Map — O(n) time, O(n) space
class Solution {
    public int[] distinctNumbers(int[] nums, int k) {
        int n = nums.length;
        int[] ans = new int[n - k + 1];
        int[] freq = new int[100001];
        int distinct = 0;

        for (int i = 0; i < k; i++) {
            if (freq[nums[i]]++ == 0) {
                distinct++;
            }
        }
        ans[0] = distinct;

        for (int i = k; i < n; i++) {
            if (freq[nums[i]]++ == 0) {
                distinct++;
            }
            if (--freq[nums[i - k]] == 0) {
                distinct--;
            }
            ans[i - k + 1] = distinct;
        }

        return ans;
    }
}
