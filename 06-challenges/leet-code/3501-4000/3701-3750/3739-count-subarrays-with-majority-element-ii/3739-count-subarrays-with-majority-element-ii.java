// https://leetcode.com/problems/count-subarrays-with-majority-element-ii/

// Solution: Prefix Balances with an Incremental Count — O(n) time, O(n) space
class Solution {
    public long countMajoritySubarrays(int[] nums, int target) {
        int n = nums.length;
        int[] countBySum = new int[2 * n + 1]; // how many prefix sums so far equal (value + n)
        int cur = n;
        countBySum[cur] = 1;
        long less = 0; // how many prefix sums so far are strictly smaller than cur
        long ans = 0;
        for (int x : nums) {
            if (x == target) {
                less += countBySum[cur];
                cur++;
            } else {
                cur--;
                less -= countBySum[cur];
            }
            ans += less;
            countBySum[cur]++;
        }
        return ans;
    }
}
