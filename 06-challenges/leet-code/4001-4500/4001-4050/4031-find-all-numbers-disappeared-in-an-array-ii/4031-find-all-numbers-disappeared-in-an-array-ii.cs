// https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/

// Solution: Presence Array + Range Scan — O(n + U) time, O(U) space
public class Solution {
    public IList<IList<int>> FindDisappearedNumbers(int[] nums, int lower, int upper) {
        bool[] present = new bool[upper + 1];
        foreach (int x in nums) {
            if (x <= upper) {
                present[x] = true;
            }
        }
        IList<IList<int>> ranges = new List<IList<int>>();
        int v = lower;
        while (v <= upper) {
            if (present[v]) {
                v++;
                continue;
            }
            int start = v;
            while (v + 1 <= upper && !present[v + 1]) {
                v++;
            }
            ranges.Add(new List<int> { start, v });
            v++;
        }
        return ranges;
    }
}
