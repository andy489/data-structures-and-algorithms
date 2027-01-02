// https://leetcode.com/problems/longest-balanced-substring-ii/

// Solution: Case Split by Distinct Letters + Prefix-Difference Hash Map — O(n) time, O(n) space
public class Solution {
    public int LongestBalanced(string s) {
        int n = s.Length;
        int best = 0;

        // one distinct letter: the longest run of equal characters
        int run = 0;
        for (int i = 0; i < n; i++) {
            if (i > 0 && s[i] == s[i - 1]) {
                run++;
            } else {
                run = 1;
            }
            best = Math.Max(best, run);
        }

        // two distinct letters x, y: inside a segment that contains no third letter, cnt(x) == cnt(y)
        string[] pairs = { "ab", "bc", "ac" };
        foreach (string pair in pairs) {
            char x = pair[0];
            char y = pair[1];
            int diff = 0;
            Dictionary<int, int> firstIndexByDiff = new Dictionary<int, int>();
            firstIndexByDiff[0] = -1;
            for (int i = 0; i < n; i++) {
                char ch = s[i];
                if (ch == x) {
                    diff++;
                } else if (ch == y) {
                    diff--;
                } else {
                    diff = 0;
                    firstIndexByDiff.Clear();
                    firstIndexByDiff[0] = i;
                    continue;
                }
                if (firstIndexByDiff.TryGetValue(diff, out int first)) {
                    best = Math.Max(best, i - first);
                } else {
                    firstIndexByDiff[diff] = i;
                }
            }
        }

        // three distinct letters: cnt(a) == cnt(b) == cnt(c)
        int a = 0;
        int b = 0;
        int c = 0;
        Dictionary<long, int> firstIndexByKey = new Dictionary<long, int>();
        long width = 2L * n + 1;
        firstIndexByKey[n * width + n] = -1;
        for (int i = 0; i < n; i++) {
            char ch = s[i];
            if (ch == 'a') {
                a++;
            } else if (ch == 'b') {
                b++;
            } else {
                c++;
            }
            long key = (a - b + n) * width + (b - c + n);
            if (firstIndexByKey.TryGetValue(key, out int first)) {
                best = Math.Max(best, i - first);
            } else {
                firstIndexByKey[key] = i;
            }
        }
        return best;
    }
}
