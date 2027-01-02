// https://leetcode.com/problems/check-ascii-palindromic/

// Solution: Build the Binary String + Two Pointers — O(n) time, O(n) space
public class Solution {
    public bool IsPalindromic(string s) {
        StringBuilder bits = new StringBuilder();
        foreach (char c in s) {
            for (int b = 7; b >= 0; b--) {
                bits.Append((c >> b) & 1);
            }
        }
        int lo = 0;
        int hi = bits.Length - 1;
        while (lo < hi) {
            if (bits[lo] != bits[hi]) {
                return false;
            }
            lo++;
            hi--;
        }
        return true;
    }
}
