// https://leetcode.com/problems/count-frequency-staircase-subarrays-ii/

// Solution: Candidate Lengths from Next Occurrences — O(n * sqrt(n)) candidate windows, O(n + max(nums)) space
class Solution {
    public int countStaircase(int[] nums) {
        int n = nums.length;
        int maxValue = 0;
        for (int v : nums) {
            maxValue = Math.max(maxValue, v);
        }
        int size = maxValue + 1;

        // positions of every value, grouped together: positions of v are order[start[v]..start[v + 1])
        int[] start = new int[size + 1];
        for (int v : nums) {
            start[v + 1]++;
        }
        for (int v = 0; v < size; v++) {
            start[v + 1] += start[v];
        }

        int[] fill = start.clone();
        int[] order = new int[n];
        int[] rank = new int[n];
        for (int p = 0; p < n; p++) {
            int v = nums[p];
            rank[p] = fill[v];
            order[fill[v]] = p;
            fill[v]++;
        }

        // next occurrence of the same value, n if none
        int[] nxt = new int[n];
        for (int p = 0; p < n; p++) {
            nxt[p] = rank[p] + 1 < start[nums[p] + 1] ? order[rank[p] + 1] : n;
        }

        int[] seenStamp = new int[size];
        int stamp = 0;
        int res = n; // every single element is a staircase

        for (int i = 0; i < n - 1; i++) {
            // nums[i] occurs once, nums[i + 1] occurs exactly twice inside [i, e]
            int lo = nxt[i + 1];
            int second = lo < n ? nxt[lo] : n;
            int hi = Math.min(nxt[i], second) - 1;
            if (lo > hi) {
                continue;
            }

            // smallest k >= 2 with i + k(k+1)/2 - 1 >= lo
            long need = lo - i + 1;
            long k = (long) ((Math.sqrt(8.0 * need + 1) - 1) / 2);
            while (k * (k + 1) / 2 < need) {
                k++;
            }
            while (k > 2 && (k - 1) * k / 2 >= need) {
                k--;
            }
            long e = i + k * (k + 1) / 2 - 1;

            while (e <= hi) {
                stamp++;
                int distinct = 0;
                boolean ok = true;
                for (int p = i; p <= e; p++) {
                    int v = nums[p];
                    if (seenStamp[v] != stamp) {
                        seenStamp[v] = stamp;
                        distinct++;
                        // the distinct-th occurrence must be inside [i, e], the next one outside
                        int q = rank[p] + distinct - 1;
                        int end = start[v + 1];
                        if (q >= end || order[q] > e || (q + 1 < end && order[q + 1] <= e)) {
                            ok = false;
                            break;
                        }
                    }
                }
                if (ok) {
                    res++;
                }
                k++;
                e += k;
            }
        }

        return res;
    }
}
