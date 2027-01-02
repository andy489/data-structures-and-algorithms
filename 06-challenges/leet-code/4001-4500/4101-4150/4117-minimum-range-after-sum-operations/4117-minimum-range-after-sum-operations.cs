// https://leetcode.com/problems/minimum-range-after-sum-operations/

// Solution: Closed Form on the Sorted Triple — O(1) time, O(1) space
public class Solution {
    public int MinRange(int a, int b, int c) {
        int x = Math.Min(a, Math.Min(b, c));
        int z = Math.Max(a, Math.Max(b, c));
        int y = a + b + c - x - z;
        return Math.Min(z - x, y);
    }
}
