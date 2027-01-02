// https://leetcode.com/problems/find-missing-elements/

// Solution: Presence Array over the Value Range — O(n + V) time, O(V) space
public class Solution {
    public IList<int> FindMissingElements(int[] nums) {
        int lo = int.MaxValue;
        int hi = int.MinValue;
        foreach (int x in nums) {
            lo = Math.Min(lo, x);
            hi = Math.Max(hi, x);
        }
        bool[] present = new bool[hi + 1];
        foreach (int x in nums) {
            present[x] = true;
        }
        List<int> missing = new List<int>();
        for (int v = lo + 1; v < hi; v++) {
            if (!present[v]) {
                missing.Add(v);
            }
        }
        return missing;
    }
}
