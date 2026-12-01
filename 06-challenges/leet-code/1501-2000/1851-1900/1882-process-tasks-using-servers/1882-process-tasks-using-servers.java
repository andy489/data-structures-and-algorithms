// https://leetcode.com/problems/process-tasks-using-servers/

// Solution: Two Priority Queues (Free + Busy) — O((n + m) log n) time, O(n + m) space
class Solution {
    public int[] assignTasks(int[] servers, int[] tasks) {
        // free: (weight, index)
        PriorityQueue<int[]> free = new PriorityQueue<>(
            (a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]
        );
        // busy: (finishTime, weight, index)
        PriorityQueue<int[]> busy = new PriorityQueue<>(
            (a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] != b[1] ? a[1] - b[1] : a[2] - b[2]
        );

        for (int i = 0; i < servers.length; i++) {
            free.offer(new int[]{servers[i], i});
        }

        int m = tasks.length;
        int[] ans = new int[m];

        for (int j = 0; j < m; j++) {
            int time = j; // task j arrives at second j

            // Release all servers that finished by 'time'
            while (!busy.isEmpty() && busy.peek()[0] <= time) {
                int[] done = busy.poll();
                free.offer(new int[]{done[1], done[2]});
            }

            if (!free.isEmpty()) {
                int[] server = free.poll();
                ans[j] = server[1];
                busy.offer(new int[]{time + tasks[j], server[0], server[1]});
            } else {
                // No free server — advance time to the earliest finish
                int[] earliest = busy.poll();
                int nextTime = earliest[0];
                free.offer(new int[]{earliest[1], earliest[2]});

                // Also release any other servers finishing at the same time
                while (!busy.isEmpty() && busy.peek()[0] == nextTime) {
                    int[] done = busy.poll();
                    free.offer(new int[]{done[1], done[2]});
                }

                int[] server = free.poll();
                ans[j] = server[1];
                busy.offer(new int[]{nextTime + tasks[j], server[0], server[1]});
            }
        }

        return ans;
    }
}
