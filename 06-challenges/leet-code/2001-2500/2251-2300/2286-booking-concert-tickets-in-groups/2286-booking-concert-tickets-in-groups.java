// https://leetcode.com/problems/booking-concert-tickets-in-groups/

// Solution: Segment Tree (max and sum of free seats) — O(log n) amortized per call, O(n) space
class BookMyShow {
    private final int n;
    private final int m;
    private final int size;       // number of leaves (power of two >= n)
    private final int[] maxFree;  // maxFree[node] = max free seats of a single row in the node's range
    private final long[] sumFree; // sumFree[node] = total free seats in the node's range
    private int firstOpenRow = 0; // every row before this one is full

    public BookMyShow(int n, int m) {
        this.n = n;
        this.m = m;
        int s = 1;
        while (s < n) {
            s <<= 1;
        }
        this.size = s;
        this.maxFree = new int[2 * s];
        this.sumFree = new long[2 * s];
        for (int i = 0; i < n; i++) {
            maxFree[s + i] = m;
            sumFree[s + i] = m;
        }
        for (int i = s - 1; i >= 1; i--) {
            maxFree[i] = Math.max(maxFree[2 * i], maxFree[2 * i + 1]);
            sumFree[i] = sumFree[2 * i] + sumFree[2 * i + 1];
        }
    }

    public int[] gather(int k, int maxRow) {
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
        update(row, maxFree[node] - k);
        return new int[]{row, seat};
    }

    public boolean scatter(int k, int maxRow) {
        if (sumFree(maxRow) < k) {
            return false;
        }
        long need = k;
        while (need > 0) {
            int free = maxFree[size + firstOpenRow];
            if (free == 0) {
                firstOpenRow++;
                continue;
            }
            long take = Math.min(free, need);
            update(firstOpenRow, free - (int) take);
            need -= take;
        }
        return true;
    }

    private void update(int row, int free) {
        int node = size + row;
        maxFree[node] = free;
        sumFree[node] = free;
        for (node >>= 1; node >= 1; node >>= 1) {
            maxFree[node] = Math.max(maxFree[2 * node], maxFree[2 * node + 1]);
            sumFree[node] = sumFree[2 * node] + sumFree[2 * node + 1];
        }
    }

    // total free seats in rows [0, maxRow]
    private long sumFree(int maxRow) {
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
 * int[] param_1 = obj.gather(k,maxRow);
 * boolean param_2 = obj.scatter(k,maxRow);
 */
