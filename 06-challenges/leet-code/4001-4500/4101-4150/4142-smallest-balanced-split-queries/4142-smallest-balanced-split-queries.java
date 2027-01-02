// https://leetcode.com/problems/smallest-balanced-split-queries/

// Solution: First/Last Occurrence Events — O(n + q * 26 log 26) time, O(26) space
class Solution {
    public int[] balancedSplits(String s, String[] queries) {
        int n = s.length();
        int[] first = new int[26];
        int[] last = new int[26];
        Arrays.fill(first, -1);
        Arrays.fill(last, -1);
        for (int i = 0; i < n; i++) {
            int x = s.charAt(i) - 'a';
            if (first[x] == -1) {
                first[x] = i;
            }
            last[x] = i;
        }

        int[] ans = new int[queries.length];
        int[] events = new int[52];
        for (int q = 0; q < queries.length; q++) {
            int lo = queries[q].charAt(0) - 'a';
            int hi = queries[q].charAt(1) - 'a';
            int k = 0;
            for (int x = lo; x <= hi; x++) {
                if (first[x] != -1) {
                    events[k++] = first[x];
                    events[k++] = last[x];
                }
            }
            int m = k / 2;
            if (m == 0) {
                ans[q] = 0;
                continue;
            }
            Arrays.sort(events, 0, k);
            int p = events[m - 1];
            if (p > n - 2 || events[m] == p) {
                ans[q] = -1;
            } else {
                ans[q] = p;
            }
        }
        return ans;
    }
}
