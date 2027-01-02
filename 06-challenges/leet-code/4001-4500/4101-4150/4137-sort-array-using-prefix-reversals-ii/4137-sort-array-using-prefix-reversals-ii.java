// https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/

// Solution: Dijkstra over Permutation States — O(n! · n · P · log(n! · P)) time, O(n!) space
class Solution {
    public int sortArray(int[] nums, int[] pre, int[] cost) {
        int n = nums.length;
        int start = 0;
        int goal = 0;
        for (int i = 0; i < n; i++) {
            start |= nums[i] << (3 * i);
            goal |= i << (3 * i);
        }
        Map<Integer, Long> distByState = new HashMap<>();
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        distByState.put(start, 0L);
        heap.add(new long[]{0, start});
        int[] arr = new int[n];
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int state = (int) top[1];
            if (d > distByState.get(state)) {
                continue;
            }
            if (state == goal) {
                return (int) d;
            }
            for (int i = 0; i < n; i++) {
                arr[i] = (state >> (3 * i)) & 7;
            }
            for (int op = 0; op < pre.length; op++) {
                int len = pre[op];
                int next = state;
                for (int i = 0; i < len; i++) {
                    next &= ~(7 << (3 * i));
                    next |= arr[len - 1 - i] << (3 * i);
                }
                long nd = d + cost[op];
                Long known = distByState.get(next);
                if (known == null || nd < known) {
                    distByState.put(next, nd);
                    heap.add(new long[]{nd, next});
                }
            }
        }
        return -1;
    }
}
