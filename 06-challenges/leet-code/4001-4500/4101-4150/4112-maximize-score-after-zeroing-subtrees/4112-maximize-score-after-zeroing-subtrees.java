// https://leetcode.com/problems/maximize-score-after-zeroing-subtrees/

// Solution: Bottom-Up Tree DP (Leaves Inward) — O(n) time, O(n) space
class Solution {
    public int maxScore(int[] parent, int[] op, int[] score) {
        int n = parent.length;
        int[] childCount = new int[n];
        for (int i = 1; i < n; i++) {
            childCount[parent[i]]++;
        }

        int[] sumDp = new int[n];
        int[] minDp = new int[n];
        Arrays.fill(minDp, Integer.MAX_VALUE);
        int[] dp = new int[n];

        int[] queue = new int[n];
        int qs = 0, qe = 0;
        for (int i = 0; i < n; i++) {
            if (childCount[i] == 0) {
                queue[qe++] = i;
            }
        }

        while (qs < qe) {
            int u = queue[qs++];
            if (minDp[u] == Integer.MAX_VALUE) {
                dp[u] = score[u]; // leaf
            } else if (op[u] == 1) {
                dp[u] = score[u] + sumDp[u] - minDp[u];
            } else {
                dp[u] = score[u] + sumDp[u] - Math.min(0, minDp[u]);
            }
            int p = parent[u];
            if (p >= 0) {
                sumDp[p] += dp[u];
                minDp[p] = Math.min(minDp[p], dp[u]);
                if (--childCount[p] == 0) {
                    queue[qe++] = p;
                }
            }
        }
        return dp[0];
    }
}
