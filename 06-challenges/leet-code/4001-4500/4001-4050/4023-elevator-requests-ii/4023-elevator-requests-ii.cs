// https://leetcode.com/problems/elevator-requests-ii/

// Solution: Interval DP on Sorted Floors (Minimum Latency on a Line) — O(m^2) time, O(m) space
public class Solution {
    public long ElevatorRequests(int n, int start, int[] requests) {
        int m = requests.Length;
        int[] sorted = (int[]) requests.Clone();
        Array.Sort(sorted);
        bool startIsRequest = Array.BinarySearch(sorted, start) >= 0;
        int extra = startIsRequest ? 0 : 1;
        int points = m + extra;
        int[] pos = new int[points];
        int s = 0; // index of start among the sorted points
        int k = 0;
        bool placed = startIsRequest;
        foreach (int floor in sorted) {
            if (!placed && start < floor) {
                s = k;
                pos[k++] = start;
                placed = true;
            }
            if (floor == start) {
                s = k;
            }
            pos[k++] = floor;
        }
        if (!placed) {
            s = k;
            pos[k] = start;
        }

        long INF = long.MaxValue / 4;
        long[] atLeft = new long[points];
        long[] atRight = new long[points];
        Array.Fill(atLeft, INF);
        Array.Fill(atRight, INF);
        atLeft[s] = 0;
        atRight[s] = 0;
        for (int len = 1; len < points; len++) {
            long[] nextLeft = new long[points];
            long[] nextRight = new long[points];
            Array.Fill(nextLeft, INF);
            Array.Fill(nextRight, INF);
            long rem = m - (len - extra); // unfulfilled requests while covering [l, r]
            for (int l = 0; l + len <= points; l++) {
                int r = l + len - 1;
                long a = atLeft[l];
                long b = atRight[l];
                if (l > 0) {
                    if (a < INF) {
                        nextLeft[l - 1] = Math.Min(nextLeft[l - 1], a + (long) (pos[l] - pos[l - 1]) * rem);
                    }
                    if (b < INF) {
                        nextLeft[l - 1] = Math.Min(nextLeft[l - 1], b + (long) (pos[r] - pos[l - 1]) * rem);
                    }
                }
                if (r < points - 1) {
                    if (b < INF) {
                        nextRight[l] = Math.Min(nextRight[l], b + (long) (pos[r + 1] - pos[r]) * rem);
                    }
                    if (a < INF) {
                        nextRight[l] = Math.Min(nextRight[l], a + (long) (pos[r + 1] - pos[l]) * rem);
                    }
                }
            }
            atLeft = nextLeft;
            atRight = nextRight;
        }
        return Math.Min(atLeft[0], atRight[0]);
    }
}
