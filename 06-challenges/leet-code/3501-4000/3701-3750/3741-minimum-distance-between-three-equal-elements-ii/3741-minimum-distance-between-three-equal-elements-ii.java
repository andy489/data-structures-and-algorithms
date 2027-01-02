// https://leetcode.com/problems/minimum-distance-between-three-equal-elements-ii/

// Solution: Track Last Two Occurrences — O(n) time, O(n) space
class Solution {
    public int minimumDistance(int[] nums) {
        int n = nums.length;
        int[] last = new int[n + 1];       // most recent index of each value
        int[] secondLast = new int[n + 1]; // the occurrence before it
        Arrays.fill(last, -1);
        Arrays.fill(secondLast, -1);
        int best = Integer.MAX_VALUE;
        for (int i = 0; i < n; i++) {
            int v = nums[i];
            if (secondLast[v] != -1) {
                // for indices a < b < i the distance is 2 * (i - a)
                best = Math.min(best, 2 * (i - secondLast[v]));
            }
            secondLast[v] = last[v];
            last[v] = i;
        }
        return best == Integer.MAX_VALUE ? -1 : best;
    }
}
