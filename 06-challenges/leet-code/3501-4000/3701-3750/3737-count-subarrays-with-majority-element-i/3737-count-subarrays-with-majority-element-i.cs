// https://leetcode.com/problems/count-subarrays-with-majority-element-i/

// Solution: Running Balance per Start — O(n^2) time, O(1) space
public class Solution {
    public int CountMajoritySubarrays(int[] nums, int target) {
        int n = nums.Length;
        int ans = 0;
        for (int i = 0; i < n; i++) {
            int balance = 0;
            for (int j = i; j < n; j++) {
                if (nums[j] == target) {
                    balance++;
                } else {
                    balance--;
                }
                if (balance > 0) {
                    ans++;
                }
            }
        }
        return ans;
    }
}

// Solution 2: Prefix Balances with an Incremental Count — O(n) time, O(n) space
public class Solution2 {
    public int CountMajoritySubarrays(int[] nums, int target) {
        int n = nums.Length;
        int[] countBySum = new int[2 * n + 1]; // how many prefix sums so far equal (value + n)
        int cur = n;
        countBySum[cur] = 1;
        int less = 0; // how many prefix sums so far are strictly smaller than cur
        int ans = 0;
        foreach (int x in nums) {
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
