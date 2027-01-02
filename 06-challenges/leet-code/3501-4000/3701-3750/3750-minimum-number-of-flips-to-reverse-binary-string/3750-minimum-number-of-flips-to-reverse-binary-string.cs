// https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/

// Solution: Count Mismatched Mirror Pairs — O(log n) time, O(log n) space
public class Solution {
    public int MinimumFlips(int n) {
        string s = Convert.ToString(n, 2);
        int len = s.Length;
        int flips = 0;
        for (int i = 0; i < len / 2; i++) {
            if (s[i] != s[len - 1 - i]) {
                flips += 2; // both positions of a mismatched pair must be flipped
            }
        }
        return flips;
    }
}
