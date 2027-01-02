// https://leetcode.com/problems/sum-of-perfect-square-ancestors/

// Solution: Square-Free Part + DFS Counter — O(n + M) time, O(n + M) space
public class Solution {
    public long SumOfAncestors(int n, int[][] edges, int[] nums) {
        int maxVal = 1;
        foreach (int x in nums) {
            maxVal = Math.Max(maxVal, x);
        }
        // squareFree[x] = x with all square factors divided out
        int[] squareFree = new int[maxVal + 1];
        for (int x = 0; x <= maxVal; x++) {
            squareFree[x] = x;
        }
        for (int j = 2; j * j <= maxVal; j++) {
            int sq = j * j;
            for (int m = sq; m <= maxVal; m += sq) {
                while (squareFree[m] % sq == 0) {
                    squareFree[m] /= sq;
                }
            }
        }

        int[] head = new int[n];
        Array.Fill(head, -1);
        int[] nxt = new int[2 * (n - 1)];
        int[] to = new int[2 * (n - 1)];
        int edgeCnt = 0;
        foreach (int[] e in edges) {
            to[edgeCnt] = e[1];
            nxt[edgeCnt] = head[e[0]];
            head[e[0]] = edgeCnt++;
            to[edgeCnt] = e[0];
            nxt[edgeCnt] = head[e[1]];
            head[e[1]] = edgeCnt++;
        }

        int[] cnt = new int[maxVal + 1]; // ancestors-or-self on the current path, by square-free part
        int[] parent = new int[n];
        int[] stack = new int[n];
        int top = 0;
        long ans = 0;
        parent[0] = -1;
        stack[top++] = 0;
        cnt[squareFree[nums[0]]]++;
        while (top > 0) {
            int u = stack[top - 1];
            int edge = head[u];
            if (edge == -1) {
                cnt[squareFree[nums[u]]]--;
                top--;
            } else {
                head[u] = nxt[edge];
                int v = to[edge];
                if (v != parent[u]) {
                    parent[v] = u;
                    int s = squareFree[nums[v]];
                    ans += cnt[s];
                    cnt[s]++;
                    stack[top++] = v;
                }
            }
        }
        return ans;
    }
}
