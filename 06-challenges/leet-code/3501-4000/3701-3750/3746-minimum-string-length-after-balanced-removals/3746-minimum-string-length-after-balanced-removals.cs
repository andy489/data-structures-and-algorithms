// https://leetcode.com/problems/minimum-string-length-after-balanced-removals/

// Solution: Count Difference — O(n) time, O(1) space
public class Solution {
    public int MinLengthAfterRemovals(string s) {
        int n = s.Length;
        int countA = 0;
        foreach (char ch in s) {
            if (ch == 'a') {
                countA++;
            }
        }
        return Math.Abs(2 * countA - n); // |countA - countB|
    }
}
