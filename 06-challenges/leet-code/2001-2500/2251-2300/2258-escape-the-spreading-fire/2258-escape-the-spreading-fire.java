// https://leetcode.com/problems/escape-the-spreading-fire/

// Solution: Fire BFS + Binary Search on the Waiting Time — O(m * n * log(m * n)) time, O(m * n) space
class Solution {
    private static final int INF = Integer.MAX_VALUE;
    private static final int[] DIRS = {1, 0, -1, 0, 1};

    public int maximumMinutes(int[][] grid) {
        int m = grid.length;
        int n = grid[0].length;

        int[] sources = new int[m * n];
        int sourceCount = 0;
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 1) {
                    sources[sourceCount++] = r * n + c;
                }
            }
        }
        int[] fireTime = bfs(grid, m, n, sources, sourceCount);

        int limit = m * n;
        if (canReach(grid, m, n, fireTime, limit)) {
            return 1_000_000_000;
        }
        if (!canReach(grid, m, n, fireTime, 0)) {
            return -1;
        }
        int lo = 0;     // canReach(lo) is true
        int hi = limit; // canReach(hi) is false
        while (hi - lo > 1) {
            int mid = (lo + hi) >>> 1;
            if (canReach(grid, m, n, fireTime, mid)) {
                lo = mid;
            } else {
                hi = mid;
            }
        }
        return lo;
    }

    // BFS over non-wall cells from the given sources; INF for unreached cells
    private int[] bfs(int[][] grid, int m, int n, int[] sources, int sourceCount) {
        int[] time = new int[m * n];
        Arrays.fill(time, INF);
        int[] queue = new int[m * n];
        int head = 0;
        int tail = 0;
        for (int i = 0; i < sourceCount; i++) {
            time[sources[i]] = 0;
            queue[tail++] = sources[i];
        }
        while (head < tail) {
            int cur = queue[head++];
            int r = cur / n;
            int c = cur % n;
            for (int k = 0; k < 4; k++) {
                int nr = r + DIRS[k];
                int nc = c + DIRS[k + 1];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] == 2) {
                    continue;
                }
                int next = nr * n + nc;
                if (time[next] == INF) {
                    time[next] = time[cur] + 1;
                    queue[tail++] = next;
                }
            }
        }
        return time;
    }

    // can we reach the safehouse if we stay 'wait' minutes at the start first?
    private boolean canReach(int[][] grid, int m, int n, int[] fireTime, int wait) {
        if (fireTime[0] <= wait) {
            return false;
        }
        int dest = m * n - 1;
        int[] dist = new int[m * n];
        Arrays.fill(dist, -1);
        int[] queue = new int[m * n];
        int head = 0;
        int tail = 0;
        dist[0] = 0;
        queue[tail++] = 0;
        while (head < tail) {
            int cur = queue[head++];
            if (cur == dest) {
                return true;
            }
            int r = cur / n;
            int c = cur % n;
            for (int k = 0; k < 4; k++) {
                int nr = r + DIRS[k];
                int nc = c + DIRS[k + 1];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] == 2) {
                    continue;
                }
                int next = nr * n + nc;
                if (dist[next] != -1) {
                    continue;
                }
                int arrival = wait + dist[cur] + 1;
                boolean safe = next == dest ? arrival <= fireTime[next] : arrival < fireTime[next];
                if (safe) {
                    dist[next] = dist[cur] + 1;
                    queue[tail++] = next;
                }
            }
        }
        return false;
    }
}

// Solution 2: Two BFS + Slack Analysis at the Safehouse — O(m * n) time, O(m * n) space
class Solution2 {
    private static final int INF = Integer.MAX_VALUE;
    private static final int[] DIRS = {1, 0, -1, 0, 1};

    public int maximumMinutes(int[][] grid) {
        int m = grid.length;
        int n = grid[0].length;

        int[] sources = new int[m * n];
        int sourceCount = 0;
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 1) {
                    sources[sourceCount++] = r * n + c;
                }
            }
        }
        int[] fire = bfs(grid, m, n, sources, sourceCount);
        int[] person = bfs(grid, m, n, new int[]{0}, 1);

        int dest = m * n - 1;
        if (person[dest] == INF) {
            return -1;
        }
        if (fire[dest] == INF) {
            return 1_000_000_000;
        }
        int d = fire[dest] - person[dest];
        if (d < 0) {
            return -1;
        }
        // the two neighbours of the safehouse
        int[] neighbours = {dest - 1, dest - n};
        for (int nb : neighbours) {
            if (person[nb] == person[dest] - 1 && fire[nb] - person[nb] > d) {
                return d;
            }
        }
        return d - 1;
    }

    // BFS over non-wall cells from the given sources; INF for unreached cells
    private int[] bfs(int[][] grid, int m, int n, int[] sources, int sourceCount) {
        int[] time = new int[m * n];
        Arrays.fill(time, INF);
        int[] queue = new int[m * n];
        int head = 0;
        int tail = 0;
        for (int i = 0; i < sourceCount; i++) {
            time[sources[i]] = 0;
            queue[tail++] = sources[i];
        }
        while (head < tail) {
            int cur = queue[head++];
            int r = cur / n;
            int c = cur % n;
            for (int k = 0; k < 4; k++) {
                int nr = r + DIRS[k];
                int nc = c + DIRS[k + 1];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] == 2) {
                    continue;
                }
                int next = nr * n + nc;
                if (time[next] == INF) {
                    time[next] = time[cur] + 1;
                    queue[tail++] = next;
                }
            }
        }
        return time;
    }
}
