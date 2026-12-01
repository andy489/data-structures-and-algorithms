// https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/

// Solution: Memoized DFS — O(n^4) time, O(n^3) space
class Solution {
    private int[][][] minMemo = new int[30][30][30];
    private int[][][] maxMemo = new int[30][30][30];

    public int[] earliestAndLatest(int n, int firstPlayer, int secondPlayer) {
        for (int[][] a : minMemo) for (int[] b : a) java.util.Arrays.fill(b, 0);
        for (int[][] a : maxMemo) for (int[] b : a) java.util.Arrays.fill(b, 0);
        int f = Math.min(firstPlayer, secondPlayer);
        int s = Math.max(firstPlayer, secondPlayer);
        return new int[]{dfs(n, f, s, true), dfs(n, f, s, false)};
    }

    private int dfs(int n, int f, int s, boolean findMin) {
        if (f + s == n + 1) {
            return 1;
        }
        int[][][] memo = findMin ? minMemo : maxMemo;
        if (memo[n][f][s] != 0) {
            return memo[n][f][s];
        }
        int best = findMin ? Integer.MAX_VALUE : 0;
        int half = (n + 1) / 2;
        // mirror s to left side for easier enumeration
        int sf = f, ss = n + 1 - s;
        // sf < ss always (since f < s means n+1-s < n+1-f, and f < n+1-s when f+s < n+1)
        // enumerate all possible new positions (nf, ns) of the two players after this round
        for (int nf = 1; nf <= sf; nf++) {
            for (int ns = nf + 1; ns <= half - (sf <= ss ? 0 : 1); ns++) {
                int sub = dfs(half, nf, ns, findMin);
                if (findMin) {
                    best = Math.min(best, sub + 1);
                } else {
                    best = Math.max(best, sub + 1);
                }
            }
        }
        if (best == Integer.MAX_VALUE) {
            best = 1;
        }
        memo[n][f][s] = best;
        return best;
    }
}
