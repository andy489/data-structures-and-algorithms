// https://leetcode.com/problems/count-magical-substring-pairs-i/

// Solution: Per-Split Distinct Counts by Expanding Outwards — O(n^2) time, O(1) space
class Solution {
    public int countMagicalPairs(String s) {
        int n = s.length();
        long result = 0;
        long[] leftCountByDistinct = new long[27];
        long[] rightCountByDistinct = new long[27];

        for (int j = 0; j < n - 1; j++) {
            Arrays.fill(leftCountByDistinct, 0);
            Arrays.fill(rightCountByDistinct, 0);

            // every start i <= j: s1 = s[i..j]
            int mask = 0;
            int distinct = 0;
            for (int i = j; i >= 0; i--) {
                int bit = 1 << (s.charAt(i) - 'a');
                if ((mask & bit) == 0) {
                    mask |= bit;
                    distinct++;
                }
                leftCountByDistinct[distinct]++;
            }

            // every end k > j: s2 = s[j + 1..k]
            mask = 0;
            distinct = 0;
            for (int k = j + 1; k < n; k++) {
                int bit = 1 << (s.charAt(k) - 'a');
                if ((mask & bit) == 0) {
                    mask |= bit;
                    distinct++;
                }
                rightCountByDistinct[distinct]++;
            }

            for (int d = 1; d <= 26; d++) {
                result += leftCountByDistinct[d] * rightCountByDistinct[d];
            }
        }
        return (int) result;
    }
}
