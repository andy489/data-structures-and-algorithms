// https://leetcode.com/problems/minimize-inversions-in-a-prefix-tree/

// Solution: Trie With Pairwise Child Costs and Bitmask DP per Node — O(n * L * 10 + B * 10 * 2^10) time, O(n * L) space
class Solution {
    public int minInversions(String[] words, int[] target) {
        int n = words.length;
        int[] pos = new int[n];
        for (int p = 0; p < n; p++) {
            pos[target[p]] = p;
        }

        int maxNodes = 1;
        for (String word : words) {
            maxNodes += word.length();
        }

        int[] nxt = new int[maxNodes * 10];
        int[] mark = new int[maxNodes];
        int[] childCount = new int[maxNodes];
        Arrays.fill(mark, -1);

        int nodes = 1;
        for (int i = 0; i < n; i++) {
            int node = 0;
            for (int t = 0; t < words[i].length(); t++) {
                int c = words[i].charAt(t) - 'a';
                if (nxt[node * 10 + c] == 0) {
                    nxt[node * 10 + c] = nodes++;
                    childCount[node]++;
                }
                node = nxt[node * 10 + c];
            }
            mark[node] = pos[i];
        }

        int[] branchId = new int[nodes];
        int branches = 0;
        for (int node = 0; node < nodes; node++) {
            branchId[node] = childCount[node] >= 2 ? branches++ : -1;
        }

        int[] seen = new int[branches * 10];
        int[] cross = new int[branches * 100];
        long result = 0;

        for (int p = 0; p < n; p++) {
            String word = words[target[p]];
            int node = 0;
            for (int t = 0; t < word.length(); t++) {
                int c = word.charAt(t) - 'a';
                if (mark[node] > p) {
                    result++;
                }
                int b = branchId[node];
                if (b >= 0) {
                    for (int y = 0; y < 10; y++) {
                        if (y != c) {
                            cross[b * 100 + c * 10 + y] += seen[b * 10 + y];
                        }
                    }
                    seen[b * 10 + c]++;
                }
                node = nxt[node * 10 + c];
            }
        }

        int[] low = new int[1024];
        for (int mask = 1; mask < 1024; mask++) {
            low[mask] = Integer.numberOfTrailingZeros(mask);
        }

        for (int node = 0; node < nodes; node++) {
            int b = branchId[node];
            if (b < 0) {
                continue;
            }

            int k = 0;
            int[] ids = new int[10];
            for (int c = 0; c < 10; c++) {
                if (nxt[node * 10 + c] != 0) {
                    ids[k++] = c;
                }
            }

            int size = 1 << k;
            // costBefore[c][mask] = sum of cross[m][c] over m in mask (all of mask placed before c)
            int[][] costBefore = new int[k][size];
            for (int c = 0; c < k; c++) {
                for (int mask = 1; mask < size; mask++) {
                    costBefore[c][mask] = costBefore[c][mask & (mask - 1)]
                            + cross[b * 100 + ids[low[mask]] * 10 + ids[c]];
                }
            }

            int[] dp = new int[size];
            Arrays.fill(dp, Integer.MAX_VALUE);
            dp[0] = 0;
            for (int mask = 0; mask < size - 1; mask++) {
                for (int c = 0; c < k; c++) {
                    if ((mask >> c & 1) == 0) {
                        int next = mask | (1 << c);
                        int cand = dp[mask] + costBefore[c][mask];
                        if (cand < dp[next]) {
                            dp[next] = cand;
                        }
                    }
                }
            }
            result += dp[size - 1];
        }

        return (int) result;
    }
}
