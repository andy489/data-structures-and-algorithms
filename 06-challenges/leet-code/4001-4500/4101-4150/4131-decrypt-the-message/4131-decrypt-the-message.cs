// https://leetcode.com/problems/decrypt-the-message/

// Solution: Token-by-Token Caesar Shift — O(n) time, O(n) space
public class Solution {
    public string DecryptMessage(string s) {
        StringBuilder sb = new StringBuilder();
        string[] tokens = s.Split(' ');
        for (int t = 0; t < tokens.Length; t++) {
            string token = tokens[t];
            int hash = token.IndexOf('#');
            int shift = (int) (long.Parse(token.Substring(hash + 1)) % 26);
            if (t > 0) {
                sb.Append(' ');
            }
            for (int i = 0; i < hash; i++) {
                sb.Append((char) ('a' + (token[i] - 'a' - shift + 26) % 26));
            }
        }
        return sb.ToString();
    }
}
