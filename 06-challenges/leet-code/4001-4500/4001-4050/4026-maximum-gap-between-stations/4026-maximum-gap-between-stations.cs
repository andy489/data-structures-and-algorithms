// https://leetcode.com/problems/maximum-gap-between-stations/

// Solution: Leftmost Prefix Match + Rightmost Suffix Match — O(n + m) time, O(n) space
public class Solution {
    public int MaximumGap(string skill, string station) {
        int n = skill.Length;
        int m = station.Length;
        int[] left = new int[n];
        int[] right = new int[n];
        int p = 0;
        for (int j = 0; j < m && p < n; j++) {
            if (station[j] == skill[p]) {
                left[p] = j;
                p++;
            }
        }
        int q = n - 1;
        for (int j = m - 1; j >= 0 && q >= 0; j--) {
            if (station[j] == skill[q]) {
                right[q] = j;
                q--;
            }
        }
        int gap = 0;
        for (int i = 1; i < n; i++) {
            gap = Math.Max(gap, right[i] - left[i - 1]);
        }
        return gap;
    }
}
