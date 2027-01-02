// https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/

// Solution: Tree DP over Node Parities (merge children at the LCA) — O(n) time, O(n) space
class Solution {
    public long minActivationCost(int[][] edges, int[] values) {
        int n = values.length;
        long inf = Long.MAX_VALUE / 4;

        int[] head = new int[n];
        Arrays.fill(head, -1);
        int[] nxt = new int[2 * (n - 1)];
        int[] to = new int[2 * (n - 1)];
        int[] cost = new int[2 * (n - 1)];
        int cnt = 0;
        for (int[] e : edges) {
            to[cnt] = e[1];
            cost[cnt] = e[2];
            nxt[cnt] = head[e[0]];
            head[e[0]] = cnt++;
            to[cnt] = e[0];
            cost[cnt] = e[2];
            nxt[cnt] = head[e[1]];
            head[e[1]] = cnt++;
        }

        // BFS order from the root 0
        int[] order = new int[n];
        int[] parent = new int[n];
        long[] parentCost = new long[n];
        Arrays.fill(parent, -1);
        int size = 0;
        order[size++] = 0;
        for (int qi = 0; qi < size; qi++) {
            int x = order[qi];
            for (int id = head[x]; id != -1; id = nxt[id]) {
                int y = to[id];
                if (y != parent[x]) {
                    parent[y] = x;
                    parentCost[y] = cost[id];
                    order[size++] = y;
                }
            }
        }

        int[] bit = new int[n];
        // down[x][p]: min cost from x to a descendant (or x itself) whose path x..descendant has parity p
        long[][] down = new long[n][2];
        for (int x = 0; x < n; x++) {
            bit[x] = Integer.bitCount(values[x]) & 1;
            down[x][0] = inf;
            down[x][1] = inf;
            down[x][bit[x]] = 0;
        }

        long answer = inf;
        for (int qi = n - 1; qi > 0; qi--) {
            int c = order[qi];
            int x = parent[c];
            long[] cand = new long[2];
            for (int q = 0; q < 2; q++) {
                cand[q] = down[c][q] >= inf ? inf : down[c][q] + parentCost[c];
            }
            // joining two branches at x is balanced iff both branch parities are equal
            for (int q = 0; q < 2; q++) {
                if (cand[q] < inf && down[x][q] < inf) {
                    answer = Math.min(answer, cand[q] + down[x][q]);
                }
            }
            for (int q = 0; q < 2; q++) {
                int p = bit[x] ^ q;
                down[x][p] = Math.min(down[x][p], cand[q]);
            }
        }

        return answer >= inf ? -1 : answer;
    }
}
