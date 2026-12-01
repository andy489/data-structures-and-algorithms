// https://leetcode.com/problems/minimum-interval-to-include-each-query/

// Solution: Sort + Min-Heap (Offline) — O((n + q) log(n + q)) time, O(n + q) space
class Solution {
    public int[] minInterval(int[][] intervals, int[] queries) {
        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);

        int q = queries.length;
        int[][] indexedQueries = new int[q][2];
        for (int i = 0; i < q; i++) {
            indexedQueries[i][0] = queries[i];
            indexedQueries[i][1] = i;
        }
        Arrays.sort(indexedQueries, (a, b) -> a[0] - b[0]);

        // min-heap: (size, right)
        PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
        int[] result = new int[q];
        int intervalIdx = 0;
        int n = intervals.length;

        for (int[] qPair : indexedQueries) {
            int qVal = qPair[0];
            int origIdx = qPair[1];

            // push all intervals whose left <= qVal
            while (intervalIdx < n && intervals[intervalIdx][0] <= qVal) {
                int left = intervals[intervalIdx][0];
                int right = intervals[intervalIdx][1];
                minHeap.offer(new int[]{right - left + 1, right});
                intervalIdx++;
            }

            // pop expired intervals
            while (!minHeap.isEmpty() && minHeap.peek()[1] < qVal) {
                minHeap.poll();
            }

            result[origIdx] = minHeap.isEmpty() ? -1 : minHeap.peek()[0];
        }

        return result;
    }
}
