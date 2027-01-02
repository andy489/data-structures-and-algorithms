// https://leetcode.com/problems/peaks-in-array-ii/

// Solution: Segment Tree over Peak Positions — O((n + q) log n) time, O(n) space
public class Solution {
    private int n;
    private int size;
    private int[] values;
    private int[] firstPeak; // leftmost peak in the node's range, -1 if none
    private int[] lastPeak;  // rightmost peak in the node's range, -1 if none
    private long[] gapSum;   // sum of (next - cur) * cur over consecutive peaks inside the node
    private int accFirst;
    private int accLast;
    private long accSum;

    public long[] CountOfPeaks(int[] nums, int[][] queries) {
        n = nums.Length;
        values = nums;
        size = 1;
        while (size < n) {
            size <<= 1;
        }
        firstPeak = new int[2 * size];
        lastPeak = new int[2 * size];
        gapSum = new long[2 * size];
        for (int i = 0; i < 2 * size; i++) {
            firstPeak[i] = -1;
            lastPeak[i] = -1;
        }
        for (int k = 0; k < n; k++) {
            SetLeaf(k);
        }
        for (int node = size - 1; node >= 1; node--) {
            Pull(node);
        }

        int answerCount = 0;
        foreach (int[] query in queries) {
            if (query[0] == 1) {
                answerCount++;
            }
        }
        long[] answer = new long[answerCount];
        int pos = 0;
        int[] stack = new int[64];
        foreach (int[] query in queries) {
            if (query[0] == 2) {
                values[query[1]] = query[2];
                for (int k = Math.Max(0, query[1] - 1); k <= Math.Min(n - 1, query[1] + 1); k++) {
                    SetLeaf(k);
                    for (int node = (k + size) >> 1; node >= 1; node >>= 1) {
                        Pull(node);
                    }
                }
            } else {
                int l = query[1];
                int r = query[2];
                accFirst = -1;
                accLast = -1;
                accSum = 0;
                int sp = 0;
                // peaks strictly inside (l, r), i.e. positions l + 1 .. r - 1
                for (int a = l + 1 + size, b = r + size; a < b; a >>= 1, b >>= 1) {
                    if ((a & 1) == 1) {
                        Absorb(a++);
                    }
                    if ((b & 1) == 1) {
                        stack[sp++] = --b;
                    }
                }
                while (sp > 0) {
                    Absorb(stack[--sp]);
                }
                if (accLast != -1) {
                    answer[pos] = accSum - (long) l * (accLast - accFirst) + (long) (r - accLast) * (accLast - l);
                }
                pos++;
            }
        }
        return answer;
    }

    private void SetLeaf(int k) {
        int node = k + size;
        if (k >= 1 && k <= n - 2 && values[k] > values[k - 1] && values[k] > values[k + 1]) {
            firstPeak[node] = k;
            lastPeak[node] = k;
        } else {
            firstPeak[node] = -1;
            lastPeak[node] = -1;
        }
    }

    private void Pull(int node) {
        int left = 2 * node;
        int right = 2 * node + 1;
        if (firstPeak[left] == -1) {
            firstPeak[node] = firstPeak[right];
            lastPeak[node] = lastPeak[right];
            gapSum[node] = gapSum[right];
        } else if (firstPeak[right] == -1) {
            firstPeak[node] = firstPeak[left];
            lastPeak[node] = lastPeak[left];
            gapSum[node] = gapSum[left];
        } else {
            firstPeak[node] = firstPeak[left];
            lastPeak[node] = lastPeak[right];
            gapSum[node] = gapSum[left] + gapSum[right] + (long) (firstPeak[right] - lastPeak[left]) * lastPeak[left];
        }
    }

    // append a tree node (which lies to the right of everything absorbed so far) to the running result
    private void Absorb(int node) {
        if (firstPeak[node] == -1) {
            return;
        }
        if (accLast == -1) {
            accFirst = firstPeak[node];
            accSum = gapSum[node];
        } else {
            accSum += gapSum[node] + (long) (firstPeak[node] - accLast) * accLast;
        }
        accLast = lastPeak[node];
    }
}
