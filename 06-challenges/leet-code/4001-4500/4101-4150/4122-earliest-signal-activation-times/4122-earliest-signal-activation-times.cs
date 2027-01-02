// https://leetcode.com/problems/earliest-signal-activation-times/

// Solution: Dijkstra-style Event Simulation — O((n + m) log m) time, O(n + m) space
public class Solution {
    public long[] EarliestActivationTimes(int n, int[][] edges, int[] requiredSignals) {
        List<(int, int)>[] graph = new List<(int, int)>[n];
        for (int i = 0; i < n; i++) {
            graph[i] = new List<(int, int)>();
        }
        foreach (int[] e in edges) {
            graph[e[0]].Add((e[1], e[2]));
        }

        long[] ans = new long[n];
        Array.Fill(ans, -1L);
        int[] received = new int[n];

        // events are (node) prioritized by arrival time
        PriorityQueue<int, long> heap = new PriorityQueue<int, long>();
        heap.Enqueue(0, 0L);
        while (heap.TryDequeue(out int u, out long t)) {
            if (ans[u] != -1) {
                continue;
            }
            received[u]++;
            if (u == 0 || received[u] == requiredSignals[u]) {
                ans[u] = t;
                foreach ((int v, int delay) in graph[u]) {
                    if (ans[v] == -1) {
                        heap.Enqueue(v, t + delay);
                    }
                }
            }
        }
        return ans;
    }
}
