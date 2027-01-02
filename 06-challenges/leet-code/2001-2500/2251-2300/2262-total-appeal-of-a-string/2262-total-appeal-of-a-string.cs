// https://leetcode.com/problems/total-appeal-of-a-string/

// Solution: Count Each Character's Contribution — O(n) time, O(1) space
public class Solution {
    public long AppealSum(string s) {
        int n = s.Length;
        int[] last = new int[26];
        Array.Fill(last, -1);
        long total = 0;
        for (int i = 0; i < n; i++) {
            int c = s[i] - 'a';
            total += (long)(i - last[c]) * (n - i);
            last[c] = i;
        }
        return total;
    }
}
