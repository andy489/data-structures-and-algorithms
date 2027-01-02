// https://leetcode.com/problems/minimum-distance-between-three-equal-elements-ii/

// Solution: Track Last Two Occurrences — O(n) time, O(n) space
public class Solution {
    public int MinimumDistance(int[] nums) {
        int n = nums.Length;
        int[] last = new int[n + 1];       // most recent index of each value
        int[] secondLast = new int[n + 1]; // the occurrence before it
        Array.Fill(last, -1);
        Array.Fill(secondLast, -1);
        int best = int.MaxValue;
        for (int i = 0; i < n; i++) {
            int v = nums[i];
            if (secondLast[v] != -1) {
                // for indices a < b < i the distance is 2 * (i - a)
                best = Math.Min(best, 2 * (i - secondLast[v]));
            }
            secondLast[v] = last[v];
            last[v] = i;
        }
        return best == int.MaxValue ? -1 : best;
    }
}
