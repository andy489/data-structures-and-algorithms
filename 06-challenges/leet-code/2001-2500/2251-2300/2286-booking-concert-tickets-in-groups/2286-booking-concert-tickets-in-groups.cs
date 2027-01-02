// https://leetcode.com/problems/booking-concert-tickets-in-groups/

// Solution: Segment Tree (max and sum of free seats) — O(log n) amortized per call, O(n) space
public class BookMyShow {
    private readonly int n;
    private readonly int m;
    private readonly int size;       // number of leaves (power of two >= n)
    private readonly int[] maxFree;  // maxFree[node] = max free seats of a single row in the node's range
    private readonly long[] sumFree; // sumFree[node] = total free seats in the node's range
    private int firstOpenRow = 0;    // every row before this one is full

    public BookMyShow(int n, int m) {
        this.n = n;
        this.m = m;
        int s = 1;
        while (s < n) {
            s <<= 1;
        }
        size = s;
        maxFree = new int[2 * s];
        sumFree = new long[2 * s];
        for (int i = 0; i < n; i++) {
            maxFree[s + i] = m;
            sumFree[s + i] = m;
        }
        for (int i = s - 1; i >= 1; i--) {
            maxFree[i] = Math.Max(maxFree[2 * i], maxFree[2 * i + 1]);
            sumFree[i] = sumFree[2 * i] + sumFree[2 * i + 1];
        }
    }

    public int[] Gather(int k, int maxRow) {
        if (maxFree[1] < k) {
            return new int[0];
        }
        // leftmost row with at least k free seats
        int node = 1;
        while (node < size) {
            if (maxFree[2 * node] >= k) {
                node = 2 * node;
            } else {
                node = 2 * node + 1;
            }
        }
        int row = node - size;
        if (row > maxRow) {
            return new int[0];
        }
        int seat = m - maxFree[node];
        Update(row, maxFree[node] - k);
        return new int[] { row, seat };
    }

    public bool Scatter(int k, int maxRow) {
        if (SumFree(maxRow) < k) {
            return false;
        }
        long need = k;
        while (need > 0) {
            int free = maxFree[size + firstOpenRow];
            if (free == 0) {
                firstOpenRow++;
                continue;
            }
            long take = Math.Min(free, need);
            Update(firstOpenRow, free - (int) take);
            need -= take;
        }
        return true;
    }

    private void Update(int row, int free) {
        int node = size + row;
        maxFree[node] = free;
        sumFree[node] = free;
        for (node >>= 1; node >= 1; node >>= 1) {
            maxFree[node] = Math.Max(maxFree[2 * node], maxFree[2 * node + 1]);
            sumFree[node] = sumFree[2 * node] + sumFree[2 * node + 1];
        }
    }

    // total free seats in rows [0, maxRow]
    private long SumFree(int maxRow) {
        long total = 0;
        int lo = size;
        int hi = size + maxRow + 1; // half-open [lo, hi)
        while (lo < hi) {
            if ((lo & 1) == 1) {
                total += sumFree[lo++];
            }
            if ((hi & 1) == 1) {
                total += sumFree[--hi];
            }
            lo >>= 1;
            hi >>= 1;
        }
        return total;
    }
}

/**
 * Your BookMyShow object will be instantiated and called as such:
 * BookMyShow obj = new BookMyShow(n, m);
 * int[] param_1 = obj.Gather(k,maxRow);
 * bool param_2 = obj.Scatter(k,maxRow);
 */
