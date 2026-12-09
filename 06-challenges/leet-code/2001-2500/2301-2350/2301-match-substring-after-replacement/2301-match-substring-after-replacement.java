// https://leetcode.com/problems/match-substring-after-replacement/

// Solution: Brute Force with Lookup Table — O(n·m) time, O(1) space
class Solution {
    public boolean matchReplacement(String s, String sub, char[][] mappings) {
        boolean[][] ok = new boolean[128][128];
        for (char[] mapping : mappings) {
            ok[mapping[0]][mapping[1]] = true;
        }

        int n = s.length();
        int m = sub.length();
        for (int i = 0; i + m <= n; i++) {
            int j = 0;
            while (j < m) {
                char a = sub.charAt(j);
                char b = s.charAt(i + j);
                if (a != b && !ok[a][b]) {
                    break;
                }
                j++;
            }
            if (j == m) {
                return true;
            }
        }
        return false;
    }
}
