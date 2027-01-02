// https://leetcode.com/problems/longest-balanced-substring-ii/

// Solution: Case Split by Distinct Letters + Prefix-Difference Hash Map — O(n) time, O(n) space
class Solution {
    public int longestBalanced(String s) {
        int n = s.length();
        int best = 0;

        // one distinct letter: the longest run of equal characters
        int run = 0;
        for (int i = 0; i < n; i++) {
            if (i > 0 && s.charAt(i) == s.charAt(i - 1)) {
                run++;
            } else {
                run = 1;
            }
            best = Math.max(best, run);
        }

        // two distinct letters x, y: inside a segment that contains no third letter, cnt(x) == cnt(y)
        String[] pairs = {"ab", "bc", "ac"};
        for (String pair : pairs) {
            char x = pair.charAt(0);
            char y = pair.charAt(1);
            int diff = 0;
            HashMap<Integer, Integer> firstIndexByDiff = new HashMap<>();
            firstIndexByDiff.put(0, -1);
            for (int i = 0; i < n; i++) {
                char ch = s.charAt(i);
                if (ch == x) {
                    diff++;
                } else if (ch == y) {
                    diff--;
                } else {
                    diff = 0;
                    firstIndexByDiff.clear();
                    firstIndexByDiff.put(0, i);
                    continue;
                }
                Integer first = firstIndexByDiff.get(diff);
                if (first != null) {
                    best = Math.max(best, i - first);
                } else {
                    firstIndexByDiff.put(diff, i);
                }
            }
        }

        // three distinct letters: cnt(a) == cnt(b) == cnt(c)
        int a = 0;
        int b = 0;
        int c = 0;
        HashMap<Long, Integer> firstIndexByKey = new HashMap<>();
        long width = 2L * n + 1;
        firstIndexByKey.put(n * width + n, -1);
        for (int i = 0; i < n; i++) {
            char ch = s.charAt(i);
            if (ch == 'a') {
                a++;
            } else if (ch == 'b') {
                b++;
            } else {
                c++;
            }
            long key = (a - b + n) * width + (b - c + n);
            Integer first = firstIndexByKey.get(key);
            if (first != null) {
                best = Math.max(best, i - first);
            } else {
                firstIndexByKey.put(key, i);
            }
        }
        return best;
    }
}
