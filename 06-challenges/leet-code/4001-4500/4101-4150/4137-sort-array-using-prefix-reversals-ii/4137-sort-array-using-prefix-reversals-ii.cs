// https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/

// Solution: Dijkstra over Permutation States — O(n! · n · P · log(n! · P)) time, O(n!) space
public class Solution {
    public int SortArray(int[] nums, int[] pre, int[] cost) {
        int n = nums.Length;
        int start = 0;
        int goal = 0;
        for (int i = 0; i < n; i++) {
            start |= nums[i] << (3 * i);
            goal |= i << (3 * i);
        }
        Dictionary<int, long> distByState = new Dictionary<int, long>();
        PriorityQueue<int, long> heap = new PriorityQueue<int, long>();
        distByState[start] = 0;
        heap.Enqueue(start, 0);
        int[] arr = new int[n];
        while (heap.TryDequeue(out int state, out long d)) {
            if (d > distByState[state]) {
                continue;
            }
            if (state == goal) {
                return (int)d;
            }
            for (int i = 0; i < n; i++) {
                arr[i] = (state >> (3 * i)) & 7;
            }
            for (int op = 0; op < pre.Length; op++) {
                int len = pre[op];
                int next = state;
                for (int i = 0; i < len; i++) {
                    next &= ~(7 << (3 * i));
                    next |= arr[len - 1 - i] << (3 * i);
                }
                long nd = d + cost[op];
                if (!distByState.TryGetValue(next, out long known) || nd < known) {
                    distByState[next] = nd;
                    heap.Enqueue(next, nd);
                }
            }
        }
        return -1;
    }
}
