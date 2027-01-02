// https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/

// Solution: Longest Matching Prefix + Bump One Letter — O(26 * n) time, O(1) space
class Solution {
    public String lexGreaterPermutation(String s, String target) {
        int n = s.length();
        int[] cnt = new int[26];
        for (int i = 0; i < n; i++) {
            cnt[s.charAt(i) - 'a']++;
        }
        int best = -1;
        for (int i = 0; i < n; i++) {
            int t = target.charAt(i) - 'a';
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
            cnt[s.charAt(i) - 'a']++;
        }
        StringBuilder res = new StringBuilder();
        for (int i = 0; i < best; i++) {
            int t = target.charAt(i) - 'a';
            cnt[t]--;
            res.append((char) ('a' + t));
        }
        int t = target.charAt(best) - 'a';
        for (int c = t + 1; c < 26; c++) {
            if (cnt[c] > 0) {
                cnt[c]--;
                res.append((char) ('a' + c));
                break;
            }
        }
        for (int c = 0; c < 26; c++) {
            for (int j = 0; j < cnt[c]; j++) {
                res.append((char) ('a' + c));
            }
        }
        return res.toString();
    }
}
