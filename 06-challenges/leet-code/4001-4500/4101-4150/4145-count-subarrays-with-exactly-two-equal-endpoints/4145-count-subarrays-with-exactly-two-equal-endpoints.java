// https://leetcode.com/problems/count-subarrays-with-exactly-two-equal-endpoints/

// Solution: Count Consecutive Equal-Value Pairs — O(n) time, O(n) space
class Solution {
    public int countSubarrays(int[] nums) {
        Set<Integer> seenValues = new HashSet<>();
        int ans = 0;
        for (int x : nums) {
            if (!seenValues.add(x)) {
                ans++; // x pairs with its previous occurrence
            }
        }
        return ans;
    }
}
