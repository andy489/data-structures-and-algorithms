// https://leetcode.com/problems/count-prefixes-of-a-given-string/

// Solution: Direct Prefix Check — O(w * L) time, O(1) space
public class Solution {
    public int CountPrefixes(string[] words, string s) {
        int count = 0;
        foreach (string word in words) {
            if (s.StartsWith(word, StringComparison.Ordinal)) {
                count++;
            }
        }
        return count;
    }
}
