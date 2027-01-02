// https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/

// Solution: Counting Simulation — O(n * V) time, O(V) space
class Solution {
    public int[] rearrangeArray(int[] nums) {
        int maxVal = 0;
        for (int x : nums) {
            maxVal = Math.max(maxVal, x);
        }

        int[] countByValue = new int[maxVal + 1];
        for (int x : nums) {
            countByValue[x]++;
        }

        int[] ans = new int[nums.length];
        int idx = 0;
        while (idx < nums.length) {
            for (int v = 1; v <= maxVal; v++) {
                if (countByValue[v] > 0) {
                    ans[idx++] = v;
                    countByValue[v]--;
                }
            }
        }

        return ans;
    }
}
