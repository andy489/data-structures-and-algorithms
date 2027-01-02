// https://leetcode.com/problems/find-root-of-a-colored-tree/

// Solution: Forced Edge Orientation via Color Cycle (In-degree Check) — O(n) time, O(n) space
class Solution {
    public int findColoredRoot(int[][] edges, String colors) {
        int n = colors.length();
        int[] degree = new int[n];
        int[] inDegree = new int[n];

        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            degree[u]++;
            degree[v]++;

            int cu = rank(colors.charAt(u));
            int cv = rank(colors.charAt(v));
            if ((cu + 1) % 3 == cv) {
                inDegree[v]++;
            } else if ((cv + 1) % 3 == cu) {
                inDegree[u]++;
            } else {
                return -1;
            }
        }

        int root = -1;
        for (int i = 0; i < n; i++) {
            if (inDegree[i] == 0) {
                if (root != -1) {
                    return -1;
                }
                root = i;
            } else if (inDegree[i] > 1) {
                return -1;
            }
        }

        if (root == -1 || degree[root] > 2) {
            return -1;
        }
        return root;
    }

    private int rank(char color) {
        if (color == 'R') {
            return 0;
        }
        if (color == 'B') {
            return 1;
        }
        return 2;
    }
}
