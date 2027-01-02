// https://leetcode.com/problems/maximize-meeting-earnings-with-idle-gaps/

// Solution: DP over Meetings Sorted by Start with Running Best of (earnings - end) — O(n log n) time, O(n) space
class Solution {
    public long maxEarnings(int[][] meetings) {
        int n = meetings.length;
        Integer[] byStart = new Integer[n];
        Integer[] byEnd = new Integer[n];
        for (int i = 0; i < n; i++) {
            byStart[i] = i;
            byEnd[i] = i;
        }
        Arrays.sort(byStart, (a, b) -> Integer.compare(meetings[a][0], meetings[b][0]));
        Arrays.sort(byEnd, (a, b) -> Integer.compare(meetings[a][1], meetings[b][1]));

        long[] earningsEndingAt = new long[n];
        long bestPrev = Long.MIN_VALUE / 2; // max of (earnings of a finished chain - its end time)
        int p = 0;
        long best = 0;
        for (int i : byStart) {
            int start = meetings[i][0];
            long revenue = meetings[i][2];
            while (p < n && meetings[byEnd[p]][1] <= start) {
                int j = byEnd[p];
                bestPrev = Math.max(bestPrev, earningsEndingAt[j] - meetings[j][1]);
                p++;
            }

            long total = revenue;
            if (bestPrev + start > 0) {
                total += bestPrev + start;
            }
            earningsEndingAt[i] = total;
            best = Math.max(best, total);
        }

        return best;
    }
}
