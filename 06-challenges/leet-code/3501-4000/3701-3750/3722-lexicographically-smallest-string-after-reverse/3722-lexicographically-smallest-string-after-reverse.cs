// https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/

// Solution: Try Every Reversal — O(n^2) time, O(n) space
public class Solution {
    public string LexSmallest(string s) {
        int n = s.Length;
        string best = s;
        for (int k = 1; k <= n; k++) {
            string prefixRev = Reverse(s.Substring(0, k)) + s.Substring(k);
            if (string.CompareOrdinal(prefixRev, best) < 0) {
                best = prefixRev;
            }
            string suffixRev = s.Substring(0, n - k) + Reverse(s.Substring(n - k));
            if (string.CompareOrdinal(suffixRev, best) < 0) {
                best = suffixRev;
            }
        }
        return best;
    }

    private string Reverse(string str) {
        char[] chars = str.ToCharArray();
        Array.Reverse(chars);
        return new string(chars);
    }
}
