// https://leetcode.com/problems/earliest-signal-activation-times/

// Solution: Dijkstra-style Event Simulation — O((n + m) log m) time, O(n + m) space
class Solution {
    public long[] earliestActivationTimes(int n, int[][] edges, int[] requiredSignals) {
        List<List<int[]>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }
        for (int[] e : edges) {
            graph.get(e[0]).add(new int[]{e[1], e[2]});
        }

        long[] ans = new long[n];
        Arrays.fill(ans, -1);
        int[] received = new int[n];

        // events are {arrival time, node}
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        heap.offer(new long[]{0, 0});
        while (!heap.isEmpty()) {
            long[] cur = heap.poll();
            long t = cur[0];
            int u = (int) cur[1];
            if (ans[u] != -1) {
                continue;
            }
            received[u]++;
            if (u == 0 || received[u] == requiredSignals[u]) {
                ans[u] = t;
                for (int[] nxt : graph.get(u)) {
                    if (ans[nxt[0]] == -1) {
                        heap.offer(new long[]{t + nxt[1], nxt[0]});
                    }
                }
            }
        }
        return ans;
    }
}
