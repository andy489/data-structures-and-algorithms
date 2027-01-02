// https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/

// Solution: Longest Matching Prefix + Bump One Letter — O(26 * n) time, O(1) space
public class Solution {
    public string LexGreaterPermutation(string s, string target) {
        int n = s.Length;
        int[] cnt = new int[26];
        for (int i = 0; i < n; i++) {
            cnt[s[i] - 'a']++;
        }
        int best = -1;
        for (int i = 0; i < n; i++) {
            int t = target[i] - 'a';
            for (int c = t + 1; c < 26; c++) {
                if (cnt[c] > 0) {
                    best = i;
                    break;
                }
            }
            if (cnt[t] == 0) {
                break;
            }
            cnt[t]--;
        }
        if (best == -1) {
            return "";
        }
        // rebuild the counts left after matching target[0..best-1]
        cnt = new int[26];
        for (int i = 0; i < n; i++) {
            cnt[s[i] - 'a']++;
        }
        StringBuilder res = new StringBuilder();
        for (int i = 0; i < best; i++) {
            int t = target[i] - 'a';
            cnt[t]--;
            res.Append((char) ('a' + t));
        }
        int tb = target[best] - 'a';
        for (int c = tb + 1; c < 26; c++) {
            if (cnt[c] > 0) {
                cnt[c]--;
                res.Append((char) ('a' + c));
                break;
            }
        }
        for (int c = 0; c < 26; c++) {
            for (int j = 0; j < cnt[c]; j++) {
                res.Append((char) ('a' + c));
            }
        }
        return res.ToString();
    }
}
