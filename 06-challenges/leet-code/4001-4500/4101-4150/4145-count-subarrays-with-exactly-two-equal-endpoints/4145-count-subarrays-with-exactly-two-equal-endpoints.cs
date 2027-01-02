// https://leetcode.com/problems/count-subarrays-with-exactly-two-equal-endpoints/

// Solution: Count Consecutive Equal-Value Pairs — O(n) time, O(n) space
public class Solution {
    public int CountSubarrays(int[] nums) {
        HashSet<int> seenValues = new HashSet<int>();
        int ans = 0;
        foreach (int x in nums) {
            if (!seenValues.Add(x)) {
                ans++; // x pairs with its previous occurrence
            }
        }
        return ans;
    }
}
