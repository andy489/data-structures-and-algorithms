// https://leetcode.com/problems/percentage-of-letter-in-string/

// Solution: Count and Integer Division — O(n) time, O(1) space
public class Solution {
    public int PercentageLetter(string s, char letter) {
        int count = 0;
        foreach (char ch in s) {
            if (ch == letter) {
                count++;
            }
        }
        return count * 100 / s.Length;
    }
}
