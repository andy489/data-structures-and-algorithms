// https://leetcode.com/problems/largest-color-value-in-a-directed-graph/

// Solution: Topological Sort (Kahn's BFS) + Color DP — O(n + m) time, O(n·26 + m) space
class Solution {
    public int largestPathValue(String colors, int[][] edges) {
        int n = colors.length();
        List<List<Integer>> adjList = new ArrayList<>();
        int[] inDeg = new int[n];

        for (int i = 0; i < n; i++) {
            adjList.add(new ArrayList<>());
        }
        for (int[] edge : edges) {
            adjList.get(edge[0]).add(edge[1]);
            inDeg[edge[1]]++;
        }

        // dp[node][c] = max count of color c on any path ending at node
        int[][] colorCount = new int[n][26];
        Queue<Integer> queue = new LinkedList<>();

        for (int i = 0; i < n; i++) {
            if (inDeg[i] == 0) {
                queue.offer(i);
                colorCount[i][colors.charAt(i) - 'a'] = 1;
            }
        }

        int processed = 0;
        int result = 0;

        while (!queue.isEmpty()) {
            int node = queue.poll();
            processed++;
            for (int c = 0; c < 26; c++) {
                result = Math.max(result, colorCount[node][c]);
            }
            for (int neighbor : adjList.get(node)) {
                for (int c = 0; c < 26; c++) {
                    int incoming = colorCount[node][c] + (colors.charAt(neighbor) - 'a' == c ? 1 : 0);
                    colorCount[neighbor][c] = Math.max(colorCount[neighbor][c], incoming);
                }
                inDeg[neighbor]--;
                if (inDeg[neighbor] == 0) {
                    queue.offer(neighbor);
                }
            }
        }

        return processed == n ? result : -1;
    }
}
